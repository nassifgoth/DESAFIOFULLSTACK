const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../database/database');
const { SEGREDO } = require('../middlewares/authMiddleware');

const router = express.Router();


router.post('/cadastro', async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
        const hash = await bcrypt.hash(senha, 10);
        await prisma.usuario.create({ data: { nome, email, senha: hash } });
        res.json({ mensagem: 'Cadastrado com sucesso!' });
    } catch (e) {
        res.status(400).json({ erro: 'Erro ao cadastrar (email já existe?)' });
    }
});


router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    const usuario = await prisma.usuario.findUnique({ where: { email } });

    if (usuario && await bcrypt.compare(senha, usuario.senha)) {
        const token = jwt.sign({ id: usuario.id }, SEGREDO, { expiresIn: '1d' });
        res.json({ token });
    } else {
        res.status(401).json({ erro: 'E-mail ou senha errados' });
    }
});

module.exports = router;
