import { useState } from "react";
import ItemCliente from "./ItemCliente";
import FormCliente from "./FormCliente";

function ListaClientes() {
    const [clientes, setClientes] = useState([]);

    function adicionarCliente(novoCliente) {
        setClientes([...clientes, novoCliente])
    }

    return (

        <div>
            <FormCliente aoAdicionar={adicionarCliente} />


            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lista de Clientes
                </label>
                <ul className="space-y-1">
                    {
                        clientes.map((cliente, index) => (
                            <ItemCliente
                                key={index}
                                nome={cliente.nome}
                                telefone={cliente.telefone}
                                email={cliente.email}
                            />
                        ))}
                </ul>
            </div>
        </div>
    )
}



export default ListaClientes;
