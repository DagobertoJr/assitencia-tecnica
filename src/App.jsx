import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Clientes from "./pages/Clientes"
import Equipamentos from "./pages/Equipamentos"
import OrdensServico from "./pages/OrdensServico"
import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {
    const [clientes, setClientes] = useState([])

    useEffect(() => {
        fetch("http://localhost:3001/clientes")
            .then(resposta => resposta.json())
            .then(dados => setClientes(dados))
    }, [])

    async function adicionarCliente(novoCliente) {
        const resposta = await fetch("http://localhost:3001/clientes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoCliente)
        })

        if (!resposta.ok){
            const erro = await resposta.json()
            alert(erro.erro)
            return
        }

        const clienteCriado = await resposta.json()
        setClientes([...clientes, clienteCriado])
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