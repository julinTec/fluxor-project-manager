export function Header() {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold text-white">
        Dashboard
      </h2>

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-cyan-500" />
      </div>
    </header>
  )
}