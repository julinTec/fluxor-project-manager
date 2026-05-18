import { Outlet } from "react-router-dom"
import { Sidebar } from "./Sidebar"
import { Header } from "./Header"

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white">
      <div className="flex">
        <Sidebar />

        <div className="flex-1 min-h-screen flex flex-col">
          <Header />

          <main className="p-6 flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}