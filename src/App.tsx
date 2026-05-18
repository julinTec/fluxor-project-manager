import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MainLayout } from "@/components/layout/MainLayout"
import { Dashboard } from "@/pages/Dashboard"
import { Projects } from "@/pages/Projects"
import { Tasks } from "@/pages/Tasks"
import { Finance } from "@/pages/Finance"
import { Gantt } from "@/pages/Gantt"
import { Settings } from "@/pages/Settings"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projetos" element={<Projects />} />
          <Route path="pendencias" element={<Tasks />} />
          <Route path="financeiro" element={<Finance />} />
          <Route path="gantt" element={<Gantt />} />
          <Route path="config" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App