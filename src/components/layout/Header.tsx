import { useMemo } from "react"
import { useLocation } from "react-router-dom"
import { Search } from "lucide-react"

export function Header() {
  const location = useLocation()

  const title = useMemo(() => {
    const path = location.pathname.replace(/^\//, '')
    if (!path) return 'Dashboard'
    if (path.startsWith('projetos')) return 'Projetos'
    if (path.startsWith('pendencias')) return 'Pendências'
    if (path.startsWith('financeiro')) return 'Financeiro'
    if (path.startsWith('gantt')) return 'Gantt'
    if (path.startsWith('config')) return 'Configurações'
    return 'Fluxor'
  }, [location.pathname])

  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            placeholder="Pesquisar"
            className="pl-10 pr-4 py-2 rounded-md bg-zinc-900 text-sm text-zinc-200 border border-zinc-800 focus:outline-none"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
        </div>

        <div className="w-10 h-10 rounded-full bg-cyan-500" />
      </div>
    </header>
  )
}