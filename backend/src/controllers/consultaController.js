const db = require('../database/db');

const listar = async (req, res) => {
    await db.read();
    const consultas = db.data.consultas.map(c => {
        const paciente = db.data.pacientes.find(p => p.id === c.paciente_id);
        const medico = db.data.medicos.find(m => m.id === c.medico_id);
        return {
            ...c,
            paciente_nome: paciente ? paciente.nome : 'Desconhecido',
            medico_nome: medico ? medico.nome : 'Desconhecido',
            especialidade: medico ? medico.especialidade : ''
        };
    });
    res.json(consultas);
};

const buscarPorId = async (req, res) => {
    await db.read();
    const consulta = db.data.consultas.find(c => c.id === parseInt(req.params.id));
    if (!consulta) return res.status(404).json({ erro: 'Consulta não encontrada' });
    res.json(consulta);
};

const criar = async (req, res) => {
    await db.read();
    const { paciente_id, medico_id, data, hora, status } = req.body;
    const novaConsulta = {
        id: Date.now(),
        paciente_id: parseInt(paciente_id),
        medico_id: parseInt(medico_id),
        data, hora,
        status: status || 'agendada'
    };
    db.data.consultas.push(novaConsulta);
    await db.write();
    res.json(novaConsulta);
};

const atualizar = async (req, res) => {
    await db.read();
    const index = db.data.consultas.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ erro: 'Consulta não encontrada' });
    db.data.consultas[index] = { ...db.data.consultas[index], ...req.body };
    await db.write();
    res.json({ mensagem: 'Consulta atualizada com sucesso!' });
};

const deletar = async (req, res) => {
    await db.read();
    db.data.consultas = db.data.consultas.filter(c => c.id !== parseInt(req.params.id));
    await db.write();
    res.json({ mensagem: 'Consulta removida com sucesso!' });
};

module.exports = { listar, buscarPorId, criar, atualizar, deletar };