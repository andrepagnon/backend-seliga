
const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3000;

let alunos = [];
let proximoIdAluno = 1;

// ROTA POST - CADASTRAR ALUNO
app.post('/alunos', (req, res) => {
    const { nome, cpf, email, telefone, dataNascimento, endereco } = req.body;

    if (!nome || !cpf || !email || !telefone || !dataNascimento || !endereco) {
        return res.status(400).json({
            erro: 'Todos os campos são obrigatórios!'
        });
    }

    const novoAluno = {
        id: proximoIdAluno++,
        nome,
        cpf,
        email,
        telefone,
        dataNascimento,
        endereco
    };

    alunos.push(novoAluno);

    return res.status(201).json({
        mensagem: 'Aluno cadastrado com sucesso!',
        aluno: novoAluno
    });
});

// ROTA INICIAL
app.get('/', (req, res) => {
    res.status(200).json({
        mensagem: 'API Academia funcionando!'
    });
});

// INICIAR SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
