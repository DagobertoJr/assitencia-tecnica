function Header() {
    const nomeEmpresa = "Infowave Tecnologia e Serviços Ltda";

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4">
            <h1 className="text-xl font-semibold text-gray-800">{nomeEmpresa}</h1>
        </header>
    )
}

export default Header