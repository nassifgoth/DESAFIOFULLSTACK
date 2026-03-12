const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/', authRoutes);
app.use('/tarefas', taskRoutes);


const PORT = 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}!`));
