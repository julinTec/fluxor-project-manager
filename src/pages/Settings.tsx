import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Settings() {
	return (
		<div className="space-y-6">
			<Card className="p-6 bg-zinc-900 border-zinc-800">
				<h3 className="text-white font-semibold mb-4">Configurações da Empresa</h3>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="text-sm text-zinc-400">Nome da Empresa</label>
						<Input defaultValue="Fluxor" className="mt-2" />
					</div>

					<div>
						<label className="text-sm text-zinc-400">Website</label>
						<Input defaultValue="https://fluxor.local" className="mt-2" />
					</div>
				</div>

				<div className="mt-4">
					<Button>Salvar</Button>
				</div>
			</Card>
		</div>
	)
}
