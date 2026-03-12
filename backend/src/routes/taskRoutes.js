const express = require('express');
const prisma = require('../database/database');
const { verificarToken } = require('../middlewares/authMiddleware');

const router = express.Router();


router.get('/', verificarToken, async (req, res) => {
    const tarefas = await prisma.tarefa.findMany({ where: { usuarioId: req.usuarioId } });
    res.json(tarefas);
});


router.post('/', verificarToken, async (req, res) => {
    const { titulo, descricao, dataLimite } = req.body;
    try {
        const tarefa = await prisma.tarefa.create({
            data: {
                titulo,
                descricao,
                dataLimite: dataLimite ? new Date(dataLimite) : null,
                usuarioId: req.usuarioId
            }
        });
        res.json(tarefa);
    } catch (e) {
        res.status(400).json({ erro: 'Erro ao criar tarefa' });
    }
});


router.put('/:id', verificarToken, async (req, res) => {
    const tarefa = await prisma.tarefa.update({
        where: { id: req.params.id },
        data: { status: 'concluída' }
    });
    res.json(tarefa);
});


router.delete('/:id', verificarToken, async (req, res) => {
    const { id } = req.params;
    await prisma.tarefa.delete({ where: { id } });
    res.json({ mensagem: 'Deletado' });
});

module.exports = router;
