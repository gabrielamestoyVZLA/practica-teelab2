const service = require('../services/camisetas.service');

const listar = (req, res) => {
    const result = service.getCamisetas(req.query);
    if (result.error) return res.status(result.status).json({ error: result.error });
    res.json(result.data);
};

const detalle = (req, res) => {
    const result = service.getCamisetaById(req.params.id);
    if (result.error) return res.status(result.status).json({ error: result.error });
    res.json(result.data);
};

module.exports = { listar, detalle };