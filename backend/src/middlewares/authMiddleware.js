const jwt = require('jsonwebtoken');
const SEGREDO = 'segredo123'; // Chave para o JWT

function verificarToken(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ erro: 'Sem permissão' });

    const token = auth.split(' ')[1]; // Tira a palavra "Bearer"
    try {
        const payload = jwt.verify(token, SEGREDO);
        req.usuarioId = payload.id; // Guarda o ID do dono do token
        next(); // Pode continuar!
    } catch (e) {
        res.status(401).json({ erro: 'Token inválido' });
    }
}

module.exports = { verificarToken, SEGREDO };
