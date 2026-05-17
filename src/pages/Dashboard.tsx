import { Card } from "@/components/ui/card"

export function Dashboard() {
  return (
    <div className="grid grid-cols-4 gap-6">
      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <h3 className="text-zinc-400 text-sm">
          Projetos Ativos
        </h3>

        <p className="text-4xl font-bold text-white mt-2">
          12
        </p>
      </Card>

      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <h3 className="text-zinc-400 text-sm">
          Receita
        </h3>

        <p className="text-4xl font-bold text-emerald-400 mt-2">
          R$ 84k
        </p>
      </Card>

      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <h3 className="text-zinc-400 text-sm">
          Pendências
        </h3>

        <p className="text-4xl font-bold text-orange-400 mt-2">
          27
        </p>
      </Card>

      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <h3 className="text-zinc-400 text-sm">
          Concluídos
        </h3>

        <p className="text-4xl font-bold text-cyan-400 mt-2">
          31
        </p>
      </Card>
    </div>
  )
}