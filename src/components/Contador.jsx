import {useState} from 'react';

function Contador() {
    const [valor, setValor] = useState(0);

    return (
        <div className="p-6">
            <p>cliques: {valor}</p>
            <br />
            <button 
                onClick={() => setValor(valor + 1)} 
                className="bg-blue-500 text-white px-4 py-2 rounded">
                    Clicar
            </button>
        </div>
    )
}
export default Contador;