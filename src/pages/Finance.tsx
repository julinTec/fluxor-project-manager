import { useMemo, useState, type ChangeEvent } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
	ResponsiveContainer,
	AreaChart,
	Area,
	XAxis,
	YAxis,
	Tooltip,
} from "recharts"

type RevenueStatus = "Pago" | "Pendente" | "Atrasado"
type CostStatus = "Previsto" | "Aprovado" | "Pago" | "Atrasado" | "Cancelado"

interface RevenueItem {
	id: string
	project: string
	contractValue: number
	receivedValue: number
	installments: number
	status: RevenueStatus
	dueDate: string
	notes?: string
}

interface CostItem {
	id: string
	description: string
	project: string
	category: string
	vendor: string
	owner: string
	budgetValue: number
	actualValue: number
	plannedDate: string
	paymentDate?: string
	status: CostStatus
	notes?: string
}

interface ProjectFinanceSummary {
	id: string
	project: string
	contractValue: number
	receivedValue: number
	pendingValue: number
	budgetValue: number
	actualCost: number
	profitPredicted: number
	profitActual: number
	marginPredicted: number
	marginActual: number
}

const mockRevenues: RevenueItem[] = [
	{
		id: "R-001",
		project: "Redesign site",
		contractValue: 120000,
		receivedValue: 60000,
		installments: 3,
		status: "Pendente",
		dueDate: "2026-06-15",
		notes: "Pagamento final do contrato",
	},
	{
		id: "R-002",
		project: "App mobile",
		contractValue: 450000,
		receivedValue: 135000,
		installments: 5,
		status: "Pendente",
		dueDate: "2026-07-20",
		notes: "2ª parcela recebida",
	},
	{
		id: "R-003",
		project: "Integração ERP",
		contractValue: 800000,
		receivedValue: 800000,
		installments: 4,
		status: "Pago",
		dueDate: "2026-02-28",
	},
	{
		id: "R-004",
		project: "Projeto X",
		contractValue: 70000,
		receivedValue: 25000,
		installments: 2,
		status: "Atrasado",
		dueDate: "2026-05-10",
	},
]

const mockCosts: CostItem[] = [
	{
		id: "C-001",
		description: "Desenvolvimento frontend",
		project: "Redesign site",
		category: "Pessoal",
		vendor: "Equipe interna",
		owner: "Ana",
		budgetValue: 45000,
		actualValue: 38000,
		plannedDate: "2026-05-05",
		paymentDate: "2026-05-10",
		status: "Pago",
		notes: "Pagamento concluído",
	},
	{
		id: "C-002",
		description: "Serviços de UX",
		project: "App mobile",
		category: "Consultoria",
		vendor: "Studio Creativo",
		owner: "Carlos",
		budgetValue: 26000,
		actualValue: 0,
		plannedDate: "2026-06-10",
		status: "Previsto",
	},
	{
		id: "C-003",
		description: "Hospedagem e infraestrutura",
		project: "Integração ERP",
		category: "Infraestrutura",
		vendor: "CloudFlux",
		owner: "Mariana",
		budgetValue: 12000,
		actualValue: 12000,
		plannedDate: "2026-04-20",
		paymentDate: "2026-04-22",
		status: "Pago",
	},
	{
		id: "C-004",
		description: "Treinamento equipe",
		project: "Projeto X",
		category: "Treinamento",
		vendor: "Experts Academy",
		owner: "Pedro",
		budgetValue: 8000,
		actualValue: 0,
		plannedDate: "2026-05-28",
		status: "Aprovado",
	},
	{
		id: "C-005",
		description: "Correção de bugs críticos",
		project: "App mobile",
		category: "Desenvolvimento",
		vendor: "Equipe interna",
		owner: "Carlos",
		budgetValue: 15000,
		actualValue: 15000,
		plannedDate: "2026-05-01",
		paymentDate: "2026-05-02",
		status: "Pago",
		notes: "Entrega homologada",
	},
]

const monthlySummary = [
	{ month: "Jan", revenue: 140000, cost: 70000 },
	{ month: "Fev", revenue: 110000, cost: 52000 },
	{ month: "Mar", revenue: 160000, cost: 88000 },
	{ month: "Abr", revenue: 210000, cost: 105000 },
	{ month: "Mai", revenue: 240000, cost: 108000 },
]

function statusBadge(status: RevenueStatus | CostStatus) {
	switch (status) {
		case "Pago":
		case "Aprovado":
			return { label: status, variant: "default" as const }
		case "Pendente":
		case "Previsto":
			return { label: status, variant: "secondary" as const }
		case "Atrasado":
			return { label: status, variant: "destructive" as const }
		case "Cancelado":
			return { label: status, variant: "ghost" as const }
	}
}

export function Finance() {
	const [revenueFilter, setRevenueFilter] = useState("")
	const [costFilter, setCostFilter] = useState("")

	const revenueTotal = useMemo(
		() => mockRevenues.reduce((sum, item) => sum + item.contractValue, 0),
		[],
	)
	const revenueReceived = useMemo(
		() => mockRevenues.reduce((sum, item) => sum + item.receivedValue, 0),
		[],
	)
	const revenuePending = useMemo(
		() => mockRevenues.reduce((sum, item) => sum + (item.contractValue - item.receivedValue), 0),
		[],
	)
	const costPredicted = useMemo(
		() => mockCosts.reduce((sum, item) => sum + item.budgetValue, 0),
		[],
	)
	const costActual = useMemo(
		() => mockCosts.reduce((sum, item) => sum + item.actualValue, 0),
		[],
	)
	const profitPredicted = revenueTotal - costPredicted
	const profitActual = revenueReceived - costActual
	const marginPredicted = revenueTotal > 0 ? profitPredicted / revenueTotal : 0
	const marginActual = revenueReceived > 0 ? profitActual / revenueReceived : 0

	const projectSummaries = useMemo<ProjectFinanceSummary[]>(() => {
		const projects = Array.from(
			new Set([...mockRevenues.map((item) => item.project), ...mockCosts.map((item) => item.project)]),
		)
		return projects.map((project) => {
			const revenues = mockRevenues.filter((item) => item.project === project)
			const costs = mockCosts.filter((item) => item.project === project)
			const contractValue = revenues.reduce((sum, item) => sum + item.contractValue, 0)
			const receivedValue = revenues.reduce((sum, item) => sum + item.receivedValue, 0)
			const pendingValue = contractValue - receivedValue
			const budgetValue = costs.reduce((sum, item) => sum + item.budgetValue, 0)
			const actualCost = costs.reduce((sum, item) => sum + item.actualValue, 0)
			const profitPredicted = contractValue - budgetValue
			const profitActual = receivedValue - actualCost
			const marginPredicted = contractValue > 0 ? profitPredicted / contractValue : 0
			const marginActual = receivedValue > 0 ? profitActual / receivedValue : 0

			return {
				id: `PRJ-${project.replace(/\W+/g, "").slice(0, 6).toUpperCase()}`,
				project,
				contractValue,
				receivedValue,
				pendingValue,
				budgetValue,
				actualCost,
				profitPredicted,
				profitActual,
				marginPredicted,
				marginActual,
			}
		})
	}, [])

	const revenueItems = useMemo(
		() =>
			mockRevenues.filter((item) =>
				!revenueFilter ||
				`${item.project} ${item.id} ${item.status}`.toLowerCase().includes(revenueFilter.toLowerCase()),
			),
		[revenueFilter],
	)
	const costItems = useMemo(
		() =>
			mockCosts.filter((item) =>
				!costFilter ||
				`${item.project} ${item.description} ${item.status}`.toLowerCase().includes(costFilter.toLowerCase()),
			),
		[costFilter],
	)

	const fmt = new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	})
	const pct = (value: number) => `${(value * 100).toFixed(1)}%`

	return (
		<div className="space-y-6">
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Receita recebida</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-emerald-400">{fmt.format(revenueReceived)}</p>
						<p className="text-sm text-zinc-400 mt-1">Valor confirmado em caixa</p>
					</CardContent>
				</Card>

				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Receita pendente</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-yellow-400">{fmt.format(revenuePending)}</p>
						<p className="text-sm text-zinc-400 mt-1">Valores aguardando recebimento</p>
					</CardContent>
				</Card>

				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Custos realizados</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-red-400">{fmt.format(costActual)}</p>
						<p className="text-sm text-zinc-400 mt-1">Despesas já pagas</p>
					</CardContent>
				</Card>

				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Custos pendentes</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-orange-400">{fmt.format(costPredicted - costActual)}</p>
						<p className="text-sm text-zinc-400 mt-1">Orçamento ainda não pago</p>
					</CardContent>
				</Card>

				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Lucro realizado</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-cyan-400">{fmt.format(profitActual)}</p>
						<p className="text-sm text-zinc-400 mt-1">Receita - custos realizados</p>
					</CardContent>
				</Card>

				<Card className="bg-zinc-900 border-zinc-800 p-5">
					<CardHeader>
						<CardTitle>Margem realizada</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold text-sky-400">{pct(marginActual)}</p>
						<p className="text-sm text-zinc-400 mt-1">Rentabilidade sobre a receita recebida</p>
					</CardContent>
				</Card>
			</div>

			<Card className="bg-zinc-900 border-zinc-800 p-5">
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
					<div>
						<h2 className="text-xl font-semibold">Financeiro</h2>
						<p className="text-zinc-400">Visão geral de receitas, custos e performance por projeto.</p>
					</div>
					<Button variant="outline">Atualizar dados</Button>
				</div>
			</Card>

			<Tabs defaultValue="overview" className="space-y-4">
				<TabsList className="rounded-full bg-zinc-900 border border-zinc-800 p-1">
					<TabsTrigger value="overview">Visão geral</TabsTrigger>
					<TabsTrigger value="revenues">Receitas</TabsTrigger>
					<TabsTrigger value="costs">Custos</TabsTrigger>
					<TabsTrigger value="by-project">Por projeto</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="space-y-6">
					<div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
						<Card className="bg-zinc-900 border-zinc-800 p-5">
							<CardHeader>
								<CardTitle>Principais indicadores</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
									<div className="rounded-3xl bg-zinc-950 p-4">
										<p className="text-sm text-zinc-400">Receita total</p>
										<p className="text-2xl font-semibold text-white">{fmt.format(revenueTotal)}</p>
									</div>
									<div className="rounded-3xl bg-zinc-950 p-4">
										<p className="text-sm text-zinc-400">Custo previsto</p>
										<p className="text-2xl font-semibold text-white">{fmt.format(costPredicted)}</p>
									</div>
									<div className="rounded-3xl bg-zinc-950 p-4">
										<p className="text-sm text-zinc-400">Lucro previsto</p>
										<p className="text-2xl font-semibold text-white">{fmt.format(profitPredicted)}</p>
									</div>
									<div className="rounded-3xl bg-zinc-950 p-4">
										<p className="text-sm text-zinc-400">Margem prevista</p>
										<p className="text-2xl font-semibold text-white">{pct(marginPredicted)}</p>
									</div>
								</div>
							</CardContent>
						</Card>

						<Card className="bg-zinc-900 border-zinc-800 p-5">
							<CardHeader>
								<CardTitle>Fluxo mensal</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="w-full h-72">
									<ResponsiveContainer width="100%" height="100%">
										<AreaChart data={monthlySummary}>
											<defs>
												<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
													<stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
													<stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
												</linearGradient>
												<linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
													<stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
													<stop offset="95%" stopColor="#f97316" stopOpacity={0} />
												</linearGradient>
											</defs>
											<XAxis dataKey="month" stroke="#94a3b8" />
											<YAxis stroke="#94a3b8" />
											<Tooltip formatter={(value) => (typeof value === "number" ? fmt.format(value) : String(value))} />
											<Area type="monotone" dataKey="revenue" stroke="#06b6d4" fill="url(#colorRevenue)" />
											<Area type="monotone" dataKey="cost" stroke="#f97316" fill="url(#colorCost)" />
										</AreaChart>
									</ResponsiveContainer>
								</div>
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				<TabsContent value="revenues" className="space-y-6">
					<Card className="bg-zinc-900 border-zinc-800 p-5">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<h3 className="text-lg font-semibold">Receitas</h3>
								<p className="text-zinc-400">Controle de contratos, parcelas e recebimentos.</p>
							</div>
							<Input
								placeholder="Buscar receita por projeto ou status"
								value={revenueFilter}
								onChange={(e: ChangeEvent<HTMLInputElement>) => setRevenueFilter(e.target.value)}
								className="max-w-sm"
							/>
						</div>
					</Card>

					<Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>ID</TableHead>
									<TableHead>Projeto</TableHead>
									<TableHead>Contrato</TableHead>
									<TableHead>Recebido</TableHead>
									<TableHead>Pendente</TableHead>
									<TableHead>Parcelas</TableHead>
									<TableHead>Status</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{revenueItems.map((item) => (
									<TableRow key={item.id}>
										<TableCell>{item.id}</TableCell>
										<TableCell>{item.project}</TableCell>
										<TableCell>{fmt.format(item.contractValue)}</TableCell>
										<TableCell>{fmt.format(item.receivedValue)}</TableCell>
										<TableCell>{fmt.format(item.contractValue - item.receivedValue)}</TableCell>
										<TableCell>{item.installments}</TableCell>
										<TableCell>
											<Badge {...statusBadge(item.status)}>{item.status}</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</Card>
				</TabsContent>

				<TabsContent value="costs" className="space-y-6">
					<Card className="bg-zinc-900 border-zinc-800 p-5">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<h3 className="text-lg font-semibold">Custos</h3>
								<p className="text-zinc-400">Registro por projeto, categoria e fornecedor.</p>
							</div>
							<Input
								placeholder="Buscar custo por projeto, categoria ou status"
								value={costFilter}
								onChange={(e: ChangeEvent<HTMLInputElement>) => setCostFilter(e.target.value)}
								className="max-w-sm"
							/>
						</div>
					</Card>

					<Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>ID</TableHead>
									<TableHead>Descrição</TableHead>
									<TableHead>Projeto</TableHead>
									<TableHead>Categoria</TableHead>
									<TableHead>Fornecedor</TableHead>
									<TableHead>Responsável</TableHead>
									<TableHead>Previsto</TableHead>
									<TableHead>Realizado</TableHead>
									<TableHead>Status</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{costItems.map((item) => (
									<TableRow key={item.id}>
										<TableCell>{item.id}</TableCell>
										<TableCell>{item.description}</TableCell>
										<TableCell>{item.project}</TableCell>
										<TableCell>{item.category}</TableCell>
										<TableCell>{item.vendor}</TableCell>
										<TableCell>{item.owner}</TableCell>
										<TableCell>{fmt.format(item.budgetValue)}</TableCell>
										<TableCell>{fmt.format(item.actualValue)}</TableCell>
										<TableCell>
											<Badge {...statusBadge(item.status)}>{item.status}</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</Card>
				</TabsContent>

				<TabsContent value="by-project" className="space-y-6">
					<Card className="bg-zinc-900 border-zinc-800 p-5 overflow-x-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Projeto</TableHead>
									<TableHead>Receita</TableHead>
									<TableHead>Recebido</TableHead>
									<TableHead>Pendente</TableHead>
									<TableHead>Custo previsto</TableHead>
									<TableHead>Custo realizado</TableHead>
									<TableHead>Lucro real</TableHead>
									<TableHead>Margem</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{projectSummaries.map((summary) => (
									<TableRow key={summary.id}>
										<TableCell>{summary.project}</TableCell>
										<TableCell>{fmt.format(summary.contractValue)}</TableCell>
										<TableCell>{fmt.format(summary.receivedValue)}</TableCell>
										<TableCell>{fmt.format(summary.pendingValue)}</TableCell>
										<TableCell>{fmt.format(summary.budgetValue)}</TableCell>
										<TableCell>{fmt.format(summary.actualCost)}</TableCell>
										<TableCell>{fmt.format(summary.profitActual)}</TableCell>
										<TableCell>{pct(summary.marginActual)}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}
