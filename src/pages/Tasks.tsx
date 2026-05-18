import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Plus } from "lucide-react"

type TaskStatus = "Pendente" | "Em andamento" | "Revisão" | "Concluído"
type Priority = "Baixa" | "Média" | "Alta" | "Crítica"

interface ChecklistItem {
	id: string
	text: string
	done: boolean
}

interface Task {
	id: string
	title: string
	description?: string
	assignee: string
	project: string
	priority: Priority
	status: TaskStatus
	dueDate: string
	checklist: ChecklistItem[]
}

const initialTasks: Task[] = [
	{
		id: "T-001",
		title: "Criar wireframes",
		description: "Esboçar telas iniciais",
		assignee: "Ana",
		project: "Redesign site",
		priority: "Alta",
		status: "Pendente",
		dueDate: "2026-06-15",
		checklist: [
			{ id: "c1", text: "Homepage", done: false },
			{ id: "c2", text: "Dashboard", done: false },
		],
	},
	{
		id: "T-002",
		title: "API endpoints",
		description: "Endpoints para autenticação e projetos",
		assignee: "Carlos",
		project: "App mobile",
		priority: "Média",
		status: "Em andamento",
		dueDate: "2026-07-01",
		checklist: [{ id: "c3", text: "Auth", done: true }],
	},
	{
		id: "T-003",
		title: "Validar integração",
		description: "Testar integração com ERP",
		assignee: "Mariana",
		project: "Integração ERP",
		priority: "Crítica",
		status: "Revisão",
		dueDate: "2026-05-30",
		checklist: [],
	},
]

export function Tasks() {
	const [tasks, setTasks] = useState<Task[]>(initialTasks)
	const [view, setView] = useState<"kanban" | "list">("kanban")
	const [search, setSearch] = useState("")
	const [projectFilter, setProjectFilter] = useState("")
	const [assigneeFilter, setAssigneeFilter] = useState("")
	const [priorityFilter, setPriorityFilter] = useState("")

	// Modal form
	const [newTitle, setNewTitle] = useState("")
	const [newDescription, setNewDescription] = useState("")
	const [newAssignee, setNewAssignee] = useState("")
	const [newProject, setNewProject] = useState("")
	const [newPriority, setNewPriority] = useState<Priority>("Média")
	const [newStatus, setNewStatus] = useState<TaskStatus>("Pendente")
	const [newDue, setNewDue] = useState<string>(new Date().toISOString().slice(0, 10))

	const projects = useMemo(() => Array.from(new Set(tasks.map((t) => t.project))), [tasks])
	const assignees = useMemo(() => Array.from(new Set(tasks.map((t) => t.assignee))), [tasks])

	const filtered = useMemo(() => {
		return tasks.filter((t) => {
			const q = search.toLowerCase()
			if (q && !(`${t.title} ${t.description} ${t.project} ${t.assignee}`.toLowerCase().includes(q))) return false
			if (projectFilter && t.project !== projectFilter) return false
			if (assigneeFilter && t.assignee !== assigneeFilter) return false
			if (priorityFilter && t.priority !== priorityFilter) return false
			return true
		})
	}, [tasks, search, projectFilter, assigneeFilter, priorityFilter])

	function addTask() {
		const id = `T-${String(tasks.length + 1).padStart(3, '0')}`
		const t: Task = {
			id,
			title: newTitle || "Sem título",
			description: newDescription,
			assignee: newAssignee || "—",
			project: newProject || "—",
			priority: newPriority,
			status: newStatus,
			dueDate: newDue,
			checklist: [],
		}

		setTasks((s) => [t, ...s])
		setNewTitle("")
		setNewDescription("")
		setNewAssignee("")
		setNewProject("")
		setNewPriority("Média")
		setNewStatus("Pendente")
		setNewDue(new Date().toISOString().slice(0, 10))
	}

	function toggleChecklist(taskId: string, itemId: string) {
		setTasks((all) =>
			all.map((t) =>
				t.id === taskId
					? { ...t, checklist: t.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done } : c)) }
					: t
			)
		)
	}

	function checklistProgress(task: Task) {
		if (task.checklist.length === 0) return 0
		const done = task.checklist.filter((c) => c.done).length
		return Math.round((done / task.checklist.length) * 100)
	}

	function isOverdue(task: Task) {
		if (task.status === "Concluído") return false
		const today = new Date().toISOString().slice(0, 10)
		return task.dueDate < today
	}

	const statuses: TaskStatus[] = ["Pendente", "Em andamento", "Revisão", "Concluído"]

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<Input placeholder="Buscar tarefas" value={search} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} className="w-64" />

					<Select onValueChange={(v: string) => setProjectFilter(v)}>
						<SelectTrigger className="w-44">
							<SelectValue placeholder="Projeto" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="">Todos</SelectItem>
							{projects.map((p) => (
								<SelectItem key={p} value={p}>{p}</SelectItem>
							))}
						</SelectContent>
					</Select>

					<Select onValueChange={(v: string) => setAssigneeFilter(v)}>
						<SelectTrigger className="w-40">
							<SelectValue placeholder="Responsável" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="">Todos</SelectItem>
							{assignees.map((a) => (
								<SelectItem key={a} value={a}>{a}</SelectItem>
							))}
						</SelectContent>
					</Select>

					<Select onValueChange={(v: string) => setPriorityFilter(v)}>
						<SelectTrigger className="w-36">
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
					<Button variant={view === 'kanban' ? 'default' : 'outline'} onClick={() => setView('kanban')}>Kanban</Button>
					<Button variant={view === 'list' ? 'default' : 'outline'} onClick={() => setView('list')}>Lista</Button>

					<Dialog>
						<DialogTrigger asChild>
							<Button>
								<Plus className="mr-2" /> Nova tarefa
							</Button>
						</DialogTrigger>

						<DialogContent>
							<DialogHeader>
								<DialogTitle>Nova Tarefa</DialogTitle>
							</DialogHeader>

							<div className="space-y-3 mt-2">
								<div>
									<label className="text-sm text-zinc-400">Título</label>
									<Input value={newTitle} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTitle(e.target.value)} className="mt-2" />
								</div>

								<div>
									<label className="text-sm text-zinc-400">Descrição</label>
									<Input value={newDescription} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewDescription(e.target.value)} className="mt-2" />
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
									<div>
										<label className="text-sm text-zinc-400">Responsável</label>
										<Input value={newAssignee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewAssignee(e.target.value)} className="mt-2" />
									</div>

									<div>
										<label className="text-sm text-zinc-400">Projeto</label>
										<Input value={newProject} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewProject(e.target.value)} className="mt-2" />
									</div>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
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
										<label className="text-sm text-zinc-400">Status</label>
										<Select onValueChange={(v: string) => setNewStatus(v as TaskStatus)}>
											<SelectTrigger className="w-full mt-2">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="Pendente">Pendente</SelectItem>
												<SelectItem value="Em andamento">Em andamento</SelectItem>
												<SelectItem value="Revisão">Revisão</SelectItem>
												<SelectItem value="Concluído">Concluído</SelectItem>
											</SelectContent>
										</Select>
									</div>

									<div>
										<label className="text-sm text-zinc-400">Prazo</label>
										<Input type="date" value={newDue} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewDue(e.target.value)} className="mt-2" />
									</div>
								</div>
							</div>

							<DialogFooter>
								<div className="flex w-full justify-end gap-2">
									<DialogTrigger asChild>
										<Button variant="outline">Cancelar</Button>
									</DialogTrigger>
									<Button onClick={addTask}>Criar</Button>
								</div>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>
			</div>

			{view === 'kanban' ? (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{statuses.map((s) => (
						<div key={s} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
							<h4 className="text-sm font-semibold text-white mb-3">{s}</h4>

							<div className="space-y-3">
								{filtered.filter((t) => t.status === s).map((t) => (
									<Card key={t.id} className="p-3 bg-zinc-800 border-zinc-700">
										<div className="flex items-start justify-between gap-2">
											<div>
												<div className="font-medium text-white">{t.title}</div>
												<div className="text-sm text-zinc-400">{t.project} • {t.assignee}</div>
											</div>

											<div className="text-right">
												<div className="mb-2">
													<span className={`px-2 py-1 rounded-full text-xs ${t.priority === 'Crítica' ? 'bg-red-600 text-white' : t.priority === 'Alta' ? 'bg-orange-500 text-white' : t.priority === 'Média' ? 'bg-yellow-500 text-black' : 'bg-emerald-300 text-black'}`}>{t.priority}</span>
												</div>
												<div className="text-xs text-zinc-300">Vence: {t.dueDate}</div>
												{isOverdue(t) && <div className="mt-1"><Badge variant="destructive">Atrasada</Badge></div>}
											</div>
										</div>

										<div className="mt-3">
											<div className="flex items-center gap-3">
												<div className="flex-1">
													<Progress value={checklistProgress(t)} />
												</div>
												<div className="text-sm text-zinc-300 w-12 text-right">{checklistProgress(t)}%</div>
											</div>
										</div>

										<div className="mt-3 text-sm text-zinc-300">
											{t.description}
										</div>

										{t.checklist.length > 0 && (
											<div className="mt-3 space-y-1">
												{t.checklist.map((c) => (
													<div key={c.id} className="flex items-center gap-2">
														<input type="checkbox" checked={c.done} onChange={() => toggleChecklist(t.id, c.id)} />
														<div className={`${c.done ? 'line-through text-zinc-500' : ''}`}>{c.text}</div>
													</div>
												))}
											</div>
										)}
									</Card>
								))}
							</div>
						</div>
					))}
				</div>
			) : (
				<Card className="p-4 bg-zinc-900 border-zinc-800">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Título</TableHead>
								<TableHead>Projeto</TableHead>
								<TableHead>Responsável</TableHead>
								<TableHead>Prioridade</TableHead>
								<TableHead>Status</TableHead>
								<TableHead>Prazo</TableHead>
								<TableHead>Checklist</TableHead>
							</TableRow>
						</TableHeader>

						<TableBody>
							{filtered.map((t) => (
								<TableRow key={t.id}>
									<TableCell className="font-medium">{t.title}</TableCell>
									<TableCell className="text-zinc-300">{t.project}</TableCell>
									<TableCell className="text-zinc-300">{t.assignee}</TableCell>
									<TableCell>
										<span className={`px-2 py-1 rounded-full text-xs ${t.priority === 'Crítica' ? 'bg-red-600 text-white' : t.priority === 'Alta' ? 'bg-orange-500 text-white' : t.priority === 'Média' ? 'bg-yellow-500 text-black' : 'bg-emerald-300 text-black'}`}>{t.priority}</span>
									</TableCell>
									<TableCell>
										<Badge className={`bg-${t.status === 'Concluído' ? 'emerald-500' : t.status === 'Em andamento' ? 'orange-500' : t.status === 'Revisão' ? 'sky-500' : 'gray-500'} text-white`}>{t.status}</Badge>
									</TableCell>
									<TableCell className="text-zinc-300">{t.dueDate} {isOverdue(t) && <Badge variant="destructive">Atrasada</Badge>}</TableCell>
									<TableCell>
										<div className="flex items-center gap-3">
											<div className="w-full">
												<Progress value={checklistProgress(t)} />
											</div>
											<div className="text-sm text-zinc-300 w-12 text-right">{checklistProgress(t)}%</div>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Card>
			)}
		</div>
	)
}
