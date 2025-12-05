const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

let usuarios = []

app.post('/signup', async (req, res) => {
    const { nome, email, senha } = req.body

    const existe = usuarios.find(u => u.email === email)
    if (existe) {
        return res.json({ ok: false, msg: 'Email já cadastrado' })
    }

    const hash = await bcrypt.hash(senha, 10)
    usuarios.push({ nome, email, senha: hash })

    res.json({ ok: true, msg: 'Usuário cadastrado' })
})

app.post('/login', async (req, res) => {
    const { email, senha } = req.body

    const usuario = usuarios.find(u => u.email === email)
    if (!usuario) {
        return res.json({ ok: false, msg: 'Usuário ou senha incorretos' })
    }

    const certo = await bcrypt.compare(senha, usuario.senha)
    if (!certo) {
        return res.json({ ok: false, msg: 'Usuário ou senha incorretos' })
    }

    res.json({ ok: true, msg: 'Login autorizado', nome: usuario.nome })
})

app.listen(port, () => {
    console.log('Servidor rodando na porta', port)
})

/*
    app.post('/signup', async (req, res) => {
        const { nome, email, senha } = req.body

        const existe = usuarios.find(u => u.email === email)
        if (existe) {
            return res.json({ ok: false, msg: 'Email já cadastrado' })
        }

        // --- TESTE VISUAL DO BCRYPT ---
        console.log('--- NOVO CADASTRO ---');
        console.log('Senha original recebida:', senha);

        const hash = await bcrypt.hash(senha, 10);

        console.log('Senha criptografada (Hash):', hash);
        console.log('-----------------------');
        // -----------------------------

        usuarios.push({ nome, email, senha: hash })

        res.json({ ok: true, msg: 'Usuário cadastrado' })
    })

    app.post('/login', async (req, res) => {
        const { email, senha } = req.body

        const usuario = usuarios.find(u => u.email === email)
        if (!usuario) {
            return res.json({ ok: false, msg: 'Usuário ou senha incorretos' })
        }

        // --- TESTE VISUAL DO BCRYPT ---
        console.log('--- TENTATIVA DE LOGIN ---');
        console.log('Senha digitada agora:', senha);
        console.log('Hash salvo no banco:', usuario.senha);

        const certo = await bcrypt.compare(senha, usuario.senha);

        console.log('O Bcrypt comparou e o resultado foi:', certo); // true ou false
        console.log('--------------------------');
        // -----------------------------

        if (!certo) {
            return res.json({ ok: false, msg: 'Usuário ou senha incorretos' })
        }

        res.json({ ok: true, msg: 'Login autorizado', nome: usuario.nome })
    })
*/ 