import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="bg-gray-900 text-blue-100 w-60 min-h-screen p-4">
            <ul>
                <li className="py-2 hover:bg-gray-800"><Link to="/dashboard">Dashboard</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/clientes">Clientes</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/equipamentos">Equipamentos</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/ordens-servico">Ordens de Serviço</Link></li>  
            </ul>
        </aside>
    );
}

export default Sidebar