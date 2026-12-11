const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3000;

// ARRAYS E CONTADORES
let alunos = [];
let proximoIdAluno = 1;

let professores = [];
let proximoIdProfessor = 1;

let planos = [];
let proximoIdPlano = 1;

let matriculas = [];
let proximoIdMatricula = 1;

// FUNCAO PARA VALIDAR IDs
function validarId(id) {
    const numero = Number(id);

    return Number.isInteger(numero) && numero > 0;
}

// VALIDA AUTOMATICAMENTE TODOS OS PARAMETROS :id
app.param('id', (req, res, next, id) => {
    if (!validarId(id)) {
        return res.status(400).json({
            erro: 'ID invalido!'
        });
    }

    req.id = Number(id);
    next();
});

// ROTA INICIAL
app.get('/', (req, res) => {
    return res.status(200).json({
        mensagem: 'API Academia funcionando!'
    });
});

// ========================================
// ALUNOS
// ========================================

// CADASTRAR ALUNO
app.post('/alunos', (req, res) => {
    const { nome, cpf, email, telefone, dataNascimento, endereco } = req.body;

    if (!nome || !cpf || !email || !telefone || !dataNascimento || !endereco) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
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

// LISTAR ALUNOS
app.get('/alunos', (req, res) => {
    return res.status(200).json(alunos);
});

// BUSCAR ALUNO POR ID
app.get('/alunos/:id', (req, res) => {
    const id = req.id;

    const aluno = alunos.find((item) => item.id === id);

    if (!aluno) {
        return res.status(404).json({
            erro: 'Aluno nao encontrado!'
        });
    }

    return res.status(200).json(aluno);
});

// ATUALIZAR ALUNO
app.put('/alunos/:id', (req, res) => {
    const id = req.id;

    const aluno = alunos.find((item) => item.id === id);

    if (!aluno) {
        return res.status(404).json({
            erro: 'Aluno nao encontrado!'
        });
    }

    const { nome, cpf, email, telefone, dataNascimento, endereco } = req.body;

    if (!nome || !cpf || !email || !telefone || !dataNascimento || !endereco) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    aluno.nome = nome;
    aluno.cpf = cpf;
    aluno.email = email;
    aluno.telefone = telefone;
    aluno.dataNascimento = dataNascimento;
    aluno.endereco = endereco;

    return res.status(200).json({
        mensagem: 'Aluno atualizado com sucesso!',
        aluno
    });
});

// EXCLUIR ALUNO
app.delete('/alunos/:id', (req, res) => {
    const id = req.id;

    const indice = alunos.findIndex((item) => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: 'Aluno nao encontrado!'
        });
    }

    alunos.splice(indice, 1);

    return res.status(200).json({
        mensagem: 'Aluno excluido com sucesso!'
    });
});

// ========================================
// PROFESSORES
// ========================================

// CADASTRAR PROFESSOR
app.post('/professores', (req, res) => {
    const { nome, cpf, email, telefone, especialidade } = req.body;

    if (!nome || !cpf || !email || !telefone || !especialidade) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    const novoProfessor = {
        id: proximoIdProfessor++,
        nome,
        cpf,
        email,
        telefone,
        especialidade
    };

    professores.push(novoProfessor);

    return res.status(201).json({
        mensagem: 'Professor cadastrado com sucesso!',
        professor: novoProfessor
    });
});

// LISTAR PROFESSORES
app.get('/professores', (req, res) => {
    return res.status(200).json(professores);
});

// BUSCAR PROFESSOR POR ID
app.get('/professores/:id', (req, res) => {
    const id = req.id;

    const professor = professores.find((item) => item.id === id);

    if (!professor) {
        return res.status(404).json({
            erro: 'Professor nao encontrado!'
        });
    }

    return res.status(200).json(professor);
});

// ATUALIZAR PROFESSOR
app.put('/professores/:id', (req, res) => {
    const id = req.id;

    const professor = professores.find((item) => item.id === id);

    if (!professor) {
        return res.status(404).json({
            erro: 'Professor nao encontrado!'
        });
    }

    const { nome, cpf, email, telefone, especialidade } = req.body;

    if (!nome || !cpf || !email || !telefone || !especialidade) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    professor.nome = nome;
    professor.cpf = cpf;
    professor.email = email;
    professor.telefone = telefone;
    professor.especialidade = especialidade;

    return res.status(200).json({
        mensagem: 'Professor atualizado com sucesso!',
        professor
    });
});

// EXCLUIR PROFESSOR
app.delete('/professores/:id', (req, res) => {
    const id = req.id;

    const indice = professores.findIndex((item) => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: 'Professor nao encontrado!'
        });
    }

    professores.splice(indice, 1);

    return res.status(200).json({
        mensagem: 'Professor excluido com sucesso!'
    });
});

// ========================================
// PLANOS
// ========================================

// CADASTRAR PLANO
app.post('/planos', (req, res) => {
    const { nome, descricao, valor, duracaoMeses } = req.body;

    if (!nome || !descricao || valor === undefined || duracaoMeses === undefined) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    const valorNumerico = Number(valor);
    const duracaoNumerica = Number(duracaoMeses);

    if (
        !Number.isFinite(valorNumerico) ||
        !Number.isFinite(duracaoNumerica) ||
        valorNumerico <= 0 ||
        duracaoNumerica <= 0
    ) {
        return res.status(400).json({
            erro: 'Valor e duracao devem ser numeros maiores que zero!'
        });
    }

    const novoPlano = {
        id: proximoIdPlano++,
        nome,
        descricao,
        valor: valorNumerico,
        duracaoMeses: duracaoNumerica
    };

    planos.push(novoPlano);

    return res.status(201).json({
        mensagem: 'Plano cadastrado com sucesso!',
        plano: novoPlano
    });
});

// LISTAR PLANOS
app.get('/planos', (req, res) => {
    return res.status(200).json(planos);
});

// BUSCAR PLANO POR ID
app.get('/planos/:id', (req, res) => {
    const id = req.id;

    const plano = planos.find((item) => item.id === id);

    if (!plano) {
        return res.status(404).json({
            erro: 'Plano nao encontrado!'
        });
    }

    return res.status(200).json(plano);
});

// ATUALIZAR PLANO
app.put('/planos/:id', (req, res) => {
    const id = req.id;

    const plano = planos.find((item) => item.id === id);

    if (!plano) {
        return res.status(404).json({
            erro: 'Plano nao encontrado!'
        });
    }

    const { nome, descricao, valor, duracaoMeses } = req.body;

    if (!nome || !descricao || valor === undefined || duracaoMeses === undefined) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    const valorNumerico = Number(valor);
    const duracaoNumerica = Number(duracaoMeses);

    if (
        !Number.isFinite(valorNumerico) ||
        !Number.isFinite(duracaoNumerica) ||
        valorNumerico <= 0 ||
        duracaoNumerica <= 0
    ) {
        return res.status(400).json({
            erro: 'Valor e duracao devem ser numeros maiores que zero!'
        });
    }

    plano.nome = nome;
    plano.descricao = descricao;
    plano.valor = valorNumerico;
    plano.duracaoMeses = duracaoNumerica;

    return res.status(200).json({
        mensagem: 'Plano atualizado com sucesso!',
        plano
    });
});

// EXCLUIR PLANO
app.delete('/planos/:id', (req, res) => {
    const id = req.id;

    const indice = planos.findIndex((item) => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: 'Plano nao encontrado!'
        });
    }

    planos.splice(indice, 1);

    return res.status(200).json({
        mensagem: 'Plano excluido com sucesso!'
    });
});

// ========================================
// MATRICULAS
// ========================================

// CADASTRAR MATRICULA
app.post('/matriculas', (req, res) => {
    const { alunoId, planoId, dataInicio, dataFim, status } = req.body;

    if (!alunoId || !planoId || !dataInicio || !dataFim || !status) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    if (!validarId(alunoId) || !validarId(planoId)) {
        return res.status(400).json({
            erro: 'ID do aluno ou do plano invalido!'
        });
    }

    const aluno = alunos.find((item) => item.id === Number(alunoId));
    const plano = planos.find((item) => item.id === Number(planoId));

    if (!aluno) {
        return res.status(404).json({
            erro: 'Aluno nao encontrado!'
        });
    }

    if (!plano) {
        return res.status(404).json({
            erro: 'Plano nao encontrado!'
        });
    }

    const novaMatricula = {
        id: proximoIdMatricula++,
        alunoId: Number(alunoId),
        planoId: Number(planoId),
        dataInicio,
        dataFim,
        status
    };

    matriculas.push(novaMatricula);

    return res.status(201).json({
        mensagem: 'Matricula cadastrada com sucesso!',
        matricula: novaMatricula
    });
});

// LISTAR MATRICULAS
app.get('/matriculas', (req, res) => {
    return res.status(200).json(matriculas);
});

// BUSCAR MATRICULA POR ID
app.get('/matriculas/:id', (req, res) => {
    const id = req.id;

    const matricula = matriculas.find((item) => item.id === id);

    if (!matricula) {
        return res.status(404).json({
            erro: 'Matricula nao encontrada!'
        });
    }

    return res.status(200).json(matricula);
});

// ATUALIZAR MATRICULA
app.put('/matriculas/:id', (req, res) => {
    const id = req.id;

    const matricula = matriculas.find((item) => item.id === id);

    if (!matricula) {
        return res.status(404).json({
            erro: 'Matricula nao encontrada!'
        });
    }

    const { alunoId, planoId, dataInicio, dataFim, status } = req.body;

    if (!alunoId || !planoId || !dataInicio || !dataFim || !status) {
        return res.status(400).json({
            erro: 'Todos os campos sao obrigatorios!'
        });
    }

    if (!validarId(alunoId) || !validarId(planoId)) {
        return res.status(400).json({
            erro: 'ID do aluno ou do plano invalido!'
        });
    }

    const aluno = alunos.find((item) => item.id === Number(alunoId));
    const plano = planos.find((item) => item.id === Number(planoId));

    if (!aluno) {
        return res.status(404).json({
            erro: 'Aluno nao encontrado!'
        });
    }

    if (!plano) {
        return res.status(404).json({
            erro: 'Plano nao encontrado!'
        });
    }

    matricula.alunoId = Number(alunoId);
    matricula.planoId = Number(planoId);
    matricula.dataInicio = dataInicio;
    matricula.dataFim = dataFim;
    matricula.status = status;

    return res.status(200).json({
        mensagem: 'Matricula atualizada com sucesso!',
        matricula
    });
});

// EXCLUIR MATRICULA
app.delete('/matriculas/:id', (req, res) => {
    const id = req.id;

    const indice = matriculas.findIndex((item) => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: 'Matricula nao encontrada!'
        });
    }

    matriculas.splice(indice, 1);

    return res.status(200).json({
        mensagem: 'Matricula excluida com sucesso!'
    });
});

// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});