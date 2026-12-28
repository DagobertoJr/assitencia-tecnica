import ListaClientes from "../components/ListaClientes";

function Clientes({clientes, adicionarCliente}){
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Clientes</h2>
            <ListaClientes clientes={clientes} adicionarCliente={adicionarCliente} />
        </div>
    )
}

export default Clientes