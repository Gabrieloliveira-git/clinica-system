const db = require('../database/db');

const listar = async (req, res) => {
    await db.read();
    res.json(db.data.medicos);
};

const buscarPorId = async (req, res) => {
    await db.read();
    const medico = db.data.medicos.find(m => m.id === parseInt(req.params.id));
    if (!medico) return res.status(404).json({ erro: 'Médico não encontrado' });
    res.json(medico);
};

const criar = async (req, res) => {
    await db.read();
    const { nome, especialidade, crm } = req.body;
    const novoMedico = {
        id: Date.now(),
        nome, especialidade, crm
    };
    db.data.medicos.push(novoMedico);
    await db.write();
    res.json(novoMedico);
};

const atualizar = async (req, res) => {
    await db.read();
    const index = db.data.medicos.findIndex(m => m.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ erro: 'Médico não encontrado' });
    db.data.medicos[index] = { ...db.data.medicos[index], ...req.body };
    await db.write();
    res.json({ mensagem: 'Médico atualizado com sucesso!' });
};

const deletar = async (req, res) => {
    await db.read();
    db.data.medicos = db.data.medicos.filter(m => m.id !== parseInt(req.params.id));
    await db.write();
    res.json({ mensagem: 'Médico removido com sucesso!' });
};

module.exports = { listar, buscarPorId, criar, atualizar, deletar };