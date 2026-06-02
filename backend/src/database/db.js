const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');

const adapter = new JSONFile(path.join(__dirname, 'clinica.json'));
const db = new Low(adapter, { pacientes: [], medicos: [], consultas: [] });

async function iniciarDB() {
    await db.read();
    db.data ||= { pacientes: [], medicos: [], consultas: [] };
    await db.write();
    console.log('Banco de dados conectado!');
}

iniciarDB();

module.exports = db;