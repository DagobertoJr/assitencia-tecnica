import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ListaClientes from './components/ListaClientes'

function App() {
    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Header />
                <main className="bg-gray-100 p-6">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Bem-vindo ao Sistema de Assistência Técnica</h2>
                    <p className="text-gray-700">Aqui você pode gerenciar clientes, equipamentos e ordens de serviço de forma eficiente.</p>
                    <ListaClientes />
                </main>
            </div>
        </div>
    )
}

export default App