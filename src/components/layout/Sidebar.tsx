import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  DollarSign,
  ChartNoAxesGantt,
  Settings,
} from "lucide-react"
import { NavLink } from "react-router-dom"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    to: "/",
  },
  {
    title: "Projetos",
    icon: FolderKanban,
    to: "/projetos",
  },
  {
    title: "Pendências",
    icon: ListTodo,
    to: "/pendencias",
  },
  {
    title: "Financeiro",
    icon: DollarSign,
    to: "/financeiro",
  },
  {
    title: "Gantt",
    icon: ChartNoAxesGantt,
    to: "/gantt",
  },
  {
    title: "Configurações",
    icon: Settings,
    to: "/config",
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
            <NavLink
              key={item.title}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-cyan-500 text-zinc-950 font-medium'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`
              }
            >
              <Icon size={20} />
              {item.title}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}