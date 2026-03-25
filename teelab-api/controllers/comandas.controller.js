const service = require('../services/comandas.service');

const crear = (req, res) => {
    const result = service.crearComanda(req.body);
    if (result.error) return res.status(result.status).json({ error: result.error });
    res.status(201).json(result.data);
};

const listar = (req, res) => {
    res.json(service.getComandas());
};

const detalle = (req, res) => {
    const comanda = service.getComandaById(req.params.id);
    if (!comanda) return res.status(404).json({ error: "Comanda no encontrada" });
    res.json(comanda);
};

module.exports = { crear, listar, detalle };