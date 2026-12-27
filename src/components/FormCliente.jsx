import { useState } from "react";

function FormCliente({ aoAdicionar }) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");

    function enviar() {
        if (nome.trim() === "") {
            alert("Por favor, insira um nome valido")
            return
        }

        if (telefone.trim() === ""){
            alert("Por favor, insira um Telefone valido")
            return
        }

        aoAdicionar({ nome, email, telefone })
        setNome("")
        setEmail("")
        setTelefone("")
    }
    return (
        <div className="flex flex-col gap-2 mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome
            </label>
            <div className="gap-2 mb-6">
                <input className="border rounded shadow bg-white px-3 py-2"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Nome"
                />
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
            </label>
            <div className="gap-2 mb-6">
                <input className="border rounded shadow bg-white px-3 py-2"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="(DDD) xxxxx-xxxx"
                />
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                E-mail
            </label>
            <div className="gap-2 mb-6">
                <input className="border rounded shadow bg-white px-3 py-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Exemplo@mail.com"
                />
            </div>
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={enviar}
            >
                Adicionar Cliente
            </button>
        </div>
    )
}

export default FormCliente