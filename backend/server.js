const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const pacientesRoutes = require('./src/routes/pacientes');
const medicosRoutes = require('./src/routes/medicos');
const consultasRoutes = require('./src/routes/consultas');

app.use('/api/pacientes', pacientesRoutes);
app.use('/api/medicos', medicosRoutes);
app.use('/api/consultas', consultasRoutes);

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});