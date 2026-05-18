import { useMemo, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogFooter,
	DialogTitle,
} from "@/components/ui/dialog"
import {
	Select,
	SelectTrigger,
	SelectContent,
	SelectItem,
	SelectValue,
} from "@/components/ui/select"
import { Plus } from "lucide-react"

type Status = "Em andamento" | "Concluído" | "Em atraso" | "Planejamento" | "Pausado"
type Priority = "Baixa" | "Média" | "Alta" | "Crítica"

interface Project {
	id: string
	name: string
	client: string
	owner: string
	status: Status
	priority: Priority
	progress: number
	startDate: string
	endDate: string
	value: number
}

const initialProjects: Project[] = [
	{
		id: "P-001",
		name: "Redesign site",
		client: "ACME Corp",
		owner: "Ana",
		status: "Em andamento",
		priority: "Alta",
		progress: 65,
		startDate: "2026-03-01",
		endDate: "2026-06-30",
		value: 12000,
	},
	{
		id: "P-002",
		name: "App mobile",
		client: "Beta Ltda",
		owner: "Carlos",
		status: "Planejamento",
		priority: "Média",
		progress: 10,
		startDate: "2026-05-01",
		endDate: "2026-12-31",
		value: 45000,
	},
	{
		id: "P-003",
		name: "Integração ERP",
		client: "Fluxor",
		owner: "Mariana",
		status: "Concluído",
		priority: "Crítica",
		progress: 100,
		startDate: "2025-10-01",
		endDate: "2026-02-28",
		value: 80000,
	},
]

export function Projects() {
	const [projects, setProjects] = useState<Project[]>(initialProjects)
	const [search, setSearch] = useState("")
	const [statusFilter, setStatusFilter] = useState<string>("")
	const [priorityFilter, setPriorityFilter] = useState<string>("")

	// Modal form state
	const [newName, setNewName] = useState("")
	const [newClient, setNewClient] = useState("")
	const [newOwner, setNewOwner] = useState("")
	const [newStatus, setNewStatus] = useState<Status>("Planejamento")
	const [newPriority, setNewPriority] = useState<Priority>("Média")
	const [newProgress, setNewProgress] = useState<number>(0)
	const [newStart, setNewStart] = useState<string>(new Date().toISOString().slice(0, 10))
	const [newEnd, setNewEnd] = useState<string>(new Date().toISOString().slice(0, 10))
	const [newValue, setNewValue] = useState<number>(0)

	const filtered = useMemo(() => {
		return projects.filter((p) => {
			const q = search.toLowerCase()
			if (q && !(`${p.name} ${p.client} ${p.owner}`.toLowerCase().includes(q))) return false
			if (statusFilter && p.status !== statusFilter) return false
			if (priorityFilter && p.priority !== priorityFilter) return false
			return true
		})
	}, [projects, search, statusFilter, priorityFilter])

	function statusColor(status: Status) {
		switch (status) {
			case "Concluído":
				return "emerald-500"
			case "Planejamento":
				return "sky-500"
			case "Em andamento":
				return "orange-500"
			case "Em atraso":
				return "red-500"
			case "Pausado":
				return "gray-500"
		}
	}

	function addProject() {
		const id = `P-${String(projects.length + 1).padStart(3, '0')}`
		const p: Project = {
			id,
			name: newName || "Sem título",
			client: newClient || "—",
			owner: newOwner || "—",
			status: newStatus,
			priority: newPriority,
			progress: newProgress,
			startDate: newStart,
			endDate: newEnd,
			value: newValue,
		}

		setProjects((s) => [p, ...s])
		// reset form
		setNewName("")
		setNewClient("")
		setNewOwner("")
		setNewStatus("Planejamento")
		setNewPriority("Média")
		setNewProgress(0)
		setNewValue(0)
	}

	const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div className="flex items-center gap-3">
					  <Input placeholder="Buscar projetos, cliente, responsável" value={search} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} className="w-64" />

					  <Select onValueChange={(v: string) => setStatusFilter(v)}>
						<SelectTrigger className="w-40">
							<SelectValue placeholder="Status" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="">Todos</SelectItem>
							<SelectItem value="Em andamento">Em andamento</SelectItem>
							<SelectItem value="Concluído">Concluído</SelectItem>
							<SelectItem value="Em atraso">Em atraso</SelectItem>
							<SelectItem value="Planejamento">Planejamento</SelectItem>
							<SelectItem value="Pausado">Pausado</SelectItem>
						</SelectContent>
					</Select>

					  <Select onValueChange={(v: string) => setPriorityFilter(v)}>
						<SelectTrigger className="w-32">
							<SelectValue placeholder="Prioridade" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="">Todas</SelectItem>
							<SelectItem value="Baixa">Baixa</SelectItem>
							<SelectItem value="Média">Média</SelectItem>
							<SelectItem value="Alta">Alta</SelectItem>
							<SelectItem value="Crítica">Crítica</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<div className="flex items-center gap-2">
					<Dialog>
						<DialogTrigger asChild>
							<Button>
								<Plus className="mr-2" /> Novo projeto
							</Button>
						</DialogTrigger>

						<DialogContent>
							<DialogHeader>
								<DialogTitle>Novo Projeto</DialogTitle>
							</DialogHeader>

							<div className="space-y-3 mt-2">
								<div>
									<label className="text-sm text-zinc-400">Nome</label>
									  <Input value={newName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewName(e.target.value)} className="mt-2" />
								</div>

								<div>
									<label className="text-sm text-zinc-400">Cliente</label>
									  <Input value={newClient} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewClient(e.target.value)} className="mt-2" />
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
									<div>
										<label className="text-sm text-zinc-400">Responsável</label>
										<Input value={newOwner} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewOwner(e.target.value)} className="mt-2" />
									</div>

									<div>
										<label className="text-sm text-zinc-400">Valor (R$)</label>
										<Input type="number" value={newValue} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewValue(Number(e.target.value))} className="mt-2" />
									</div>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
									<div>
										<label className="text-sm text-zinc-400">Data início</label>
										<Input type="date" value={newStart} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewStart(e.target.value)} className="mt-2" />
									</div>

									<div>
										<label className="text-sm text-zinc-400">Prazo final</label>
										<Input type="date" value={newEnd} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewEnd(e.target.value)} className="mt-2" />
									</div>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
									<div>
										<label className="text-sm text-zinc-400">Status</label>
										<Select onValueChange={(v: string) => setNewStatus(v as Status)}>
											<SelectTrigger className="w-full mt-2">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="Em andamento">Em andamento</SelectItem>
												<SelectItem value="Concluído">Concluído</SelectItem>
												<SelectItem value="Em atraso">Em atraso</SelectItem>
												<SelectItem value="Planejamento">Planejamento</SelectItem>
												<SelectItem value="Pausado">Pausado</SelectItem>
											</SelectContent>
										</Select>
									</div>

									<div>
										<label className="text-sm text-zinc-400">Prioridade</label>
										<Select onValueChange={(v: string) => setNewPriority(v as Priority)}>
											<SelectTrigger className="w-full mt-2">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="Baixa">Baixa</SelectItem>
												<SelectItem value="Média">Média</SelectItem>
												<SelectItem value="Alta">Alta</SelectItem>
												<SelectItem value="Crítica">Crítica</SelectItem>
											</SelectContent>
										</Select>
									</div>

									<div>
										<label className="text-sm text-zinc-400">Progresso (%)</label>
										<Input type="number" value={newProgress} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewProgress(Number(e.target.value))} className="mt-2" />
									</div>
								</div>
							</div>

							<DialogFooter>
								<div className="flex w-full justify-end gap-2">
									<DialogTrigger asChild>
										<Button variant="outline">Cancelar</Button>
									</DialogTrigger>
									<Button onClick={addProject}>Criar</Button>
								</div>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<Card className="p-4 bg-zinc-900 border-zinc-800 lg:col-span-2">
					<CardHeader>
						<CardTitle>Projetos</CardTitle>
					</CardHeader>

					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Projeto</TableHead>
									<TableHead>Cliente</TableHead>
									<TableHead>Responsável</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Prioridade</TableHead>
									<TableHead>Progresso</TableHead>
									<TableHead>Datas</TableHead>
									<TableHead>Valor</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{filtered.map((p) => (
									<TableRow key={p.id}>
										<TableCell className="font-medium">{p.name}</TableCell>
										<TableCell className="text-zinc-300">{p.client}</TableCell>
										<TableCell className="text-zinc-300">{p.owner}</TableCell>
										<TableCell>
											<Badge variant="default" className={`bg-${statusColor(p.status)} text-white`}>{p.status}</Badge>
										</TableCell>
										<TableCell>
											<span className={`px-2 py-1 rounded-full text-xs ${p.priority === 'Crítica' ? 'bg-red-600 text-white' : p.priority === 'Alta' ? 'bg-orange-500 text-white' : p.priority === 'Média' ? 'bg-yellow-500 text-black' : 'bg-emerald-300 text-black'}`}>
												{p.priority}
											</span>
										</TableCell>
										<TableCell className="w-48">
											<div className="flex items-center gap-3">
												<div className="w-full">
													<Progress value={p.progress} />
												</div>
												<div className="text-sm text-zinc-300 w-12 text-right">{p.progress}%</div>
											</div>
										</TableCell>
										<TableCell className="text-zinc-300">{p.startDate} → {p.endDate}</TableCell>
										<TableCell className="text-zinc-300">{fmt.format(p.value)}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</CardContent>
				</Card>

				<div className="space-y-4">
					<Card className="p-4 bg-zinc-900 border-zinc-800">
						<h4 className="text-white font-semibold mb-2">Visão Geral</h4>
						<div className="text-sm text-zinc-300">Total de projetos: {projects.length}</div>
						<div className="text-sm text-zinc-300">Valor total: {fmt.format(projects.reduce((s, p) => s + p.value, 0))}</div>
					</Card>

					<Card className="p-4 bg-zinc-900 border-zinc-800">
						<h4 className="text-white font-semibold mb-2">Atalhos</h4>
						<div className="flex flex-col gap-2">
							<Button variant="ghost">Importar projetos</Button>
							<Button variant="ghost">Exportar CSV</Button>
						</div>
					</Card>
				</div>
			</div>
		</div>
	)
}
