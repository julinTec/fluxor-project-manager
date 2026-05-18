import { Card } from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table"

const projects = [
  { id: 'P-001', name: 'Redesign site', status: 'Em andamento' },
  { id: 'P-002', name: 'App mobile', status: 'Planejado' },
]

const activities = [
  { id: 1, text: 'Ana comentou em Redesign site', time: '2h' },
  { id: 2, text: 'Carlos atualizou tarefa API endpoints', time: '5h' },
]

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-zinc-400 text-sm">Projetos Ativos</h3>
          <p className="text-3xl font-bold text-white mt-2">12</p>
        </Card>

        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-zinc-400 text-sm">Receita</h3>
          <p className="text-3xl font-bold text-emerald-400 mt-2">R$ 84k</p>
        </Card>

        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-zinc-400 text-sm">Pendências</h3>
          <p className="text-3xl font-bold text-orange-400 mt-2">27</p>
        </Card>

        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-zinc-400 text-sm">Concluídos</h3>
          <p className="text-3xl font-bold text-cyan-400 mt-2">31</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-4 bg-zinc-900 border-zinc-800 lg:col-span-2">
          <h3 className="text-white font-semibold mb-4">Projetos Recentes</h3>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Projeto</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {projects.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="text-zinc-300">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${p.status === 'Concluído' ? 'bg-emerald-500 text-white' : p.status === 'Planejado' ? 'bg-sky-500 text-white' : 'bg-orange-500 text-white'}`}>
                      {p.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="p-4 bg-zinc-900 border-zinc-800">
          <h3 className="text-white font-semibold mb-4">Atividades Recentes</h3>
          <div className="space-y-3">
            {activities.map((a) => (
              <div key={a.id} className="flex items-center justify-between">
                <div className="text-sm text-zinc-300">{a.text}</div>
                <div className="text-xs text-zinc-500">{a.time}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}