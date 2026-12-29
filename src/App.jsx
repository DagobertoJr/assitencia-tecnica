import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Clientes from "./pages/Clientes"
import Equipamentos from "./pages/Equipamentos"
import OrdensServico from "./pages/OrdensServico"
import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {
    const [clientes, setClientes] = useState(() => {
        const clientes = localStorage.getItem("clientes")

        if (clientes === null) {
            return []
        }

        return JSON.parse(clientes)
    })

    useEffect(() => {
        localStorage.setItem("clientes", JSON.stringify(clientes))
    }, [clientes])

    function adicionarCliente(novoCliente) {
        setClientes([...clientes, novoCliente])
    }

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Header />
                <main className="bg-gray-100 p-6">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/clientes" element={<Clientes clientes={clientes} adicionarCliente={adicionarCliente} />} />
                        <Route path="/equipamentos" element={<Equipamentos />} />
                        <Route path="/ordens-servico" element={<OrdensServico />} />
                    </Routes>
                    
                </main>
            </div>
        </div>
    )
}

export default App