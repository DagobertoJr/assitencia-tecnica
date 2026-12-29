import { Link } from "react-router-dom";
import logoMarca from "../assets/img-site.png"

function Sidebar() {
    return (
        <aside className="bg-gray-900 text-blue-100 w-60 min-h-screen p-4">
            <img src={logoMarca} alt="InfocadSys" className="w-40 mx-auto mb-6" />
            <ul>
                <li className="py-2 hover:bg-gray-800"><Link to="/dashboard" className="block">Dashboard</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/clientes" className="block">Clientes</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/equipamentos" className="block">Equipamentos</Link></li>
                <li className="py-2 hover:bg-gray-800"><Link to="/ordens-servico" className="block">Ordens de Serviço</Link></li>  
            </ul>
        </aside>
    );
}

export default Sidebar