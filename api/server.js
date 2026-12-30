import express from "express"
import cors from "cors"
import conexao from "./conexao.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/clientes", async (req, res) => {
    const [linhas] = await conexao.query("SELECT * FROM clientes")
    res.json(linhas)
})

app.post("/clientes", async (req, res) => {
    const { nome, telefone, email } = req.body

    if (!nome || nome.trim() === ""){
        return res.status(400).json({ erro: "O nome é obrigatorio"})
    }

    if (!telefone || telefone.trim() === ""){
        return res.status(400).json({ erro: "O telefone é obrigatorio"})
    }

    const [resultado] = await conexao.query(
        "INSERT INTO clientes (nome, telefone, email) VALUES (?, ?, ?)",
        [nome, telefone, email]
    )

    res.status(201).json({ id: resultado.insertId, nome, telefone, email })
})

app.listen(3001, () => {
    console.log("API rodando em http://localhost:3001")
})

