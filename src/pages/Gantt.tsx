import { useCallback, useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Gantt library
import { Gantt as GanttComponent, ViewMode, Task as GanttTask } from "gantt-task-react"
import "gantt-task-react/dist/index.css"

type Status = "Planejamento" | "Em andamento" | "Concluído" | "Pausado" | "Em atraso"

function statusColor(status: Status) {
	switch (status) {
		case "Concluído":
			return '#10B981' // green
		case "Planejamento":
			return '#38BDF8' // sky
		case "Em andamento":
			return '#F59E0B' // amber
		case "Em atraso":
			return '#EF4444' // red
		case "Pausado":
			return '#94A3B8' // gray
		default:
			return '#06B6D4'
	}
}

// Helper to create Gantt tasks from project stages
function toGanttTask(id: string, name: string, start: string, end: string, progress = 0, dependencies?: string, color?: string): GanttTask {
	return {
		id,
		name,
		start: new Date(start),
		end: new Date(end),
		type: 'task',
		progress,
		dependencies: dependencies || undefined,
		styles: `background: ${color || '#06b6d4'}; color: #fff; border-radius: 6px;`,
	}
}

export function Gantt() {
	const [view, setView] = useState<ViewMode>(ViewMode.Month)

	// Mocked projects with stages, dependencies and progress
	const initial: GanttTask[] = useMemo(() => {
		return [
			toGanttTask('S-001', 'Planejamento', '2026-03-01', '2026-03-15', 100, undefined, statusColor('Concluído')),
			toGanttTask('S-002', 'Design', '2026-03-16', '2026-04-15', 70, 'S-001', statusColor('Em andamento')),
			toGanttTask('S-003', 'Desenvolvimento', '2026-04-16', '2026-06-30', 40, 'S-002', statusColor('Em andamento')),
			toGanttTask('S-004', 'Testes', '2026-07-01', '2026-07-31', 0, 'S-003', statusColor('Planejamento')),
			toGanttTask('S-005', 'Entrega', '2026-08-01', '2026-08-05', 0, 'S-004', statusColor('Planejamento')),
			// Another project
			toGanttTask('P2-001', 'Kickoff', '2026-05-01', '2026-05-03', 100, undefined, statusColor('Concluído')),
			toGanttTask('P2-002', 'MVP', '2026-05-04', '2026-07-15', 25, 'P2-001', statusColor('Em andamento')),
			toGanttTask('P2-003', 'Beta', '2026-07-16', '2026-08-15', 0, 'P2-002', statusColor('Planejamento')),
		]
	}, [])

	const [tasks, setTasks] = useState<GanttTask[]>(initial)

	const onDateChange = useCallback((task: GanttTask) => {
		setTasks((all) => all.map((t) => (t.id === task.id ? task : t)))
	}, [])

	const onProgressChange = useCallback((task: GanttTask) => {
		setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, progress: task.progress } : t)))
	}, [])

	const onDoubleClick = useCallback((task: GanttTask) => {
		// Open details panel or modal in a full app; here we just log
		// eslint-disable-next-line no-alert
		alert(`Tarefa: ${task.name}\nProgresso: ${task.progress}%`)
	}, [])

	function changeView(next: ViewMode) {
		setView(next)
	}

	return (
		<div className="space-y-6">
			<Card className="p-4 bg-zinc-900 border-zinc-800">
				<div className="flex items-center justify-between gap-4 mb-4">
					<h3 className="text-white font-semibold">Cronograma Gantt</h3>

					<div className="flex items-center gap-2">
						<Button variant={view === ViewMode.Day ? 'default' : 'outline'} onClick={() => changeView(ViewMode.Day)}>Dia</Button>
						<Button variant={view === ViewMode.Week ? 'default' : 'outline'} onClick={() => changeView(ViewMode.Week)}>Semana</Button>
						<Button variant={view === ViewMode.Month ? 'default' : 'outline'} onClick={() => changeView(ViewMode.Month)}>Mês</Button>
						<Button variant={view === ViewMode.Quarter ? 'default' : 'outline'} onClick={() => changeView(ViewMode.Quarter)}>Trimestre</Button>
					</div>
				</div>

				<div className="w-full">
					<GanttComponent
						tasks={tasks}
						viewMode={view}
						onDateChange={onDateChange}
						onProgressChange={onProgressChange}
						onDoubleClick={onDoubleClick}
						listCellWidth={300}
						columnWidth={60}
					/>
				</div>

				<div className="mt-4 flex items-center gap-3">
					<div className="text-sm text-zinc-400">Legenda:</div>
					<div className="flex items-center gap-2">
						<div className="w-4 h-4 rounded" style={{ background: statusColor('Concluído') }} />
						<div className="text-sm text-zinc-300">Concluído</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-4 h-4 rounded" style={{ background: statusColor('Em andamento') }} />
						<div className="text-sm text-zinc-300">Em andamento</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-4 h-4 rounded" style={{ background: statusColor('Planejamento') }} />
						<div className="text-sm text-zinc-300">Planejamento</div>
					</div>
				</div>
			</Card>
		</div>
	)
}
