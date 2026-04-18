import { useState } from "react"
import Sidebar from "../components/layout/Sidebar"
import TopTabs from "../components/layout/TopTabs"

export default function Home() {

    const [sidebarOpen, setSidebarOpen] = useState(true)

    const [simulationData, setSimulationData] = useState(null)

    return (
        <div className="flex h-screen overflow-hidden">
            {/* SIDEBAR */}
            <div className={`flex flex-col h-full border-r transition-all duration-300 ${sidebarOpen ? "w-80" : "w-14"}`}>
                <Sidebar
                    collapsed={!sidebarOpen}
                    toggle={() => setSidebarOpen(v => !v)}
                    onRun={setSimulationData}
                />
            </div>

            {/* MAIN */}
            <div className="flex-1 p-4 flex flex-col">
                {/* TopTabs сверху */}
                <div className="mb-4">
                  <TopTabs />
                </div>
                <div className="flex-1 h-full rounded-lg border flex items-center justify-center text-muted-foreground">
                    Graph / Analytics
                </div>
            </div>
        </div>
    )
}