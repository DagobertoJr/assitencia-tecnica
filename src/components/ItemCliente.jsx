function ItemCliente({ nome, email, telefone }) {

    return (
        <li className="bg-white px-3 py-2">
            {nome} - {telefone} - {email} 
        </li>
    )
}

export default ItemCliente