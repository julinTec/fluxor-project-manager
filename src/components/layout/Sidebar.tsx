import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  DollarSign,
  ChartNoAxesGantt,
  Settings,
} from "lucide-react"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projetos",
    icon: FolderKanban,
  },
  {
    title: "Pendências",
    icon: ListTodo,
  },
  {
    title: "Financeiro",
    icon: DollarSign,
  },
  {
    title: "Gantt",
    icon: ChartNoAxesGantt,
  },
  {
    title: "Configurações",
    icon: Settings,
  },
]

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-zinc-950 border-r border-zinc-800 p-4">
      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        Fluxor
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.title}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-white transition"
            >
              <Icon size={20} />
              {item.title}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}