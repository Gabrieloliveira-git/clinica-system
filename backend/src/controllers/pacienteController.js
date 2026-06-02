const db = require('../database/db');

const listar = async (req, res) => {
    await db.read();
    res.json(db.data.pacientes);
};

const buscarPorId = async (req, res) => {
    await db.read();
    const paciente = db.data.pacientes.find(p => p.id === parseInt(req.params.id));
    if (!paciente) return res.status(404).json({ erro: 'Paciente não encontrado' });
    res.json(paciente);
};

const criar = async (req, res) => {
    await db.read();
    const { nome, cpf, telefone, data_nascimento } = req.body;
    const novoPaciente = {
        id: Date.now(),
        nome, cpf, telefone, data_nascimento
    };
    db.data.pacientes.push(novoPaciente);
    await db.write();
    res.json(novoPaciente);
};

const atualizar = async (req, res) => {
    await db.read();
    const index = db.data.pacientes.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ erro: 'Paciente não encontrado' });
    db.data.pacientes[index] = { ...db.data.pacientes[index], ...req.body };
    await db.write();
    res.json({ mensagem: 'Paciente atualizado com sucesso!' });
};

const deletar = async (req, res) => {
    await db.read();
    db.data.pacientes = db.data.pacientes.filter(p => p.id !== parseInt(req.params.id));
    await db.write();
    res.json({ mensagem: 'Paciente removido com sucesso!' });
};

module.exports = { listar, buscarPorId, criar, atualizar, deletar };