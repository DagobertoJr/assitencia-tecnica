function Sidebar() {
    return (
        <aside className="bg-gray-900 text-blue-100 w-60 min-h-screen p-4">
            <ul>
                <li className="py-2 hover:bg-gray-800">Dashboard</li>
                <li className="py-2 hover:bg-gray-800">Clientes</li>
                <li className="py-2 hover:bg-gray-800">Equipamentos</li>
                <li className="py-2 hover:bg-gray-800">Ordens de Serviço</li>  
            </ul>
        </aside>
    );
}

export default Sidebar