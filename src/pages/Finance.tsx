import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

import {
	ResponsiveContainer,
	AreaChart,
	Area,
	XAxis,
	YAxis,
	Tooltip,
	PieChart,
	Pie,
	Cell,
} from "recharts"

type PaymentStatus = "Pago" | "Pendente" | "Atrasado"

interface Transaction {
	id: string
	date: string
	description: string
	project?: string
	amount: number
	status: PaymentStatus
	type: "entrada" | "pagamento" | "pendencia"
}

const mockTransactions: Transaction[] = [
	{ id: "F-001", date: "2026-05-01", description: "Fatura ACME - fase 1", project: "Redesign site", amount: 5000, status: "Pago", type: "entrada" },
	{ id: "F-002", date: "2026-05-10", description: "Parcelamento Beta - 1/3", project: "App mobile", amount: 15000, status: "Pendente", type: "pendencia" },
	{ id: "F-003", date: "2026-04-15", description: "Pagamento Fluxor - ERP", project: "Integração ERP", amount: 80000, status: "Pago", type: "pagamento" },
	{ id: "F-004", date: "2026-04-30", description: "Despesas gerais", amount: -12000, status: "Pago", type: "entrada" },
	{ id: "F-005", date: "2026-03-20", description: "Fatura atrasada Cliente X", project: "Projeto X", amount: 7000, status: "Atrasado", type: "pendencia" },
]

const monthlyData = [
	{ month: "Jan", revenue: 20000 },
	{ month: "Fev", revenue: 18000 },
	{ month: "Mar", revenue: 22000 },
	{ month: "Abr", revenue: 25000 },
	{ month: "Mai", revenue: 30000 },
]

export function Finance() {
	const [transactions] = useState<Transaction[]>(mockTransactions)
	const [filter, setFilter] = useState<string>("")

	const totals = useMemo(() => {
		const entradas = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
		const despesas = transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
		const pendentes = transactions.filter((t) => t.status === "Pendente").reduce((s, t) => s + t.amount, 0)
		return { entradas, despesas, pendentes }
	}, [transactions])

	const pieData = useMemo(() => {
		const paid = transactions.filter((t) => t.status === "Pago").reduce((s, t) => s + Math.abs(t.amount), 0)
		const pending = transactions.filter((t) => t.status === "Pendente").reduce((s, t) => s + Math.abs(t.amount), 0)
		const overdue = transactions.filter((t) => t.status === "Atrasado").reduce((s, t) => s + Math.abs(t.amount), 0)
		return [
			{ name: "Pago", value: paid },
			{ name: "Pendente", value: pending },
			{ name: "Atrasado", value: overdue },
		]
	}, [transactions])

	const filtered = useMemo(() => {
		if (!filter) return transactions
		const q = filter.toLowerCase()
		return transactions.filter((t) => `${t.description} ${t.project || ''}`.toLowerCase().includes(q))
	}, [transactions, filter])

	const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

	const COLORS = ['#10B981', '#F59E0B', '#EF4444']

	return (
		<div className="space-y-6">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card className="p-6 bg-zinc-900 border-zinc-800">
					<h3 className="text-zinc-400 text-sm">Entradas</h3>
					<p className="text-3xl font-bold text-emerald-400 mt-2">{fmt.format(totals.entradas)}</p>
				</Card>

				<Card className="p-6 bg-zinc-900 border-zinc-800">
					<h3 className="text-zinc-400 text-sm">Despesas</h3>
					<p className="text-3xl font-bold text-red-400 mt-2">{fmt.format(Math.abs(totals.despesas))}</p>
				</Card>

				<Card className="p-6 bg-zinc-900 border-zinc-800">
					<h3 className="text-zinc-400 text-sm">Pendências</h3>
					<p className="text-3xl font-bold text-orange-400 mt-2">{fmt.format(Math.abs(totals.pendentes))}</p>
				</Card>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<Card className="p-4 bg-zinc-900 border-zinc-800 lg:col-span-2">
					<h3 className="text-white font-semibold mb-4">Resumo Mensal</h3>
					<div className="w-full h-48">
						<ResponsiveContainer width="100%" height="100%">
							<AreaChart data={monthlyData}>
								<defs>
									<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
										<stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
										<stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
									</linearGradient>
								</defs>
								<XAxis dataKey="month" stroke="#94a3b8" />
								<YAxis stroke="#94a3b8" />
								<Tooltip formatter={(value: number) => fmt.format(value)} />
								<Area type="monotone" dataKey="revenue" stroke="#06b6d4" fill="url(#colorRevenue)" />
							</AreaChart>
						</ResponsiveContainer>
					</div>
				</Card>

				<Card className="p-4 bg-zinc-900 border-zinc-800">
					<h3 className="text-white font-semibold mb-4">Status Financeiro</h3>
					<div className="w-full h-48">
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8">
									{pieData.map((_, index) => (
										<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
									))}
								</Pie>
								<Tooltip formatter={(value: number) => fmt.format(value)} />
							</PieChart>
						</ResponsiveContainer>
					</div>
				</Card>
			</div>

			<Card className="p-4 bg-zinc-900 border-zinc-800">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-white font-semibold">Transações</h3>
					<div className="flex items-center gap-2">
						<input placeholder="Buscar" value={filter} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value)} className="px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-zinc-200" />
						<Button variant="ghost">Exportar CSV</Button>
					</div>
				</div>

				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>ID</TableHead>
							<TableHead>Data</TableHead>
							<TableHead>Descrição</TableHead>
							<TableHead>Projeto</TableHead>
							<TableHead>Valor</TableHead>
							<TableHead>Status</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{filtered.map((t) => (
							<TableRow key={t.id}>
								<TableCell className="text-zinc-300">{t.id}</TableCell>
								<TableCell className="text-zinc-300">{t.date}</TableCell>
								<TableCell className="font-medium">{t.description}</TableCell>
								<TableCell className="text-zinc-300">{t.project || '—'}</TableCell>
								<TableCell className={`font-medium ${t.amount < 0 ? 'text-red-400' : 'text-emerald-400'}`}>{fmt.format(t.amount)}</TableCell>
								<TableCell>
									<Badge variant={t.status === 'Pago' ? 'default' : t.status === 'Pendente' ? 'secondary' : 'destructive'} className={t.status === 'Pendente' ? 'bg-yellow-500 text-black' : ''}>{t.status}</Badge>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Card>
		</div>
	)
}
