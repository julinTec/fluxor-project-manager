import { ReactNode } from "react"
import { Sidebar } from "./Sidebar"
import { Header } from "./Header"

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <div className="flex bg-black text-white">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}