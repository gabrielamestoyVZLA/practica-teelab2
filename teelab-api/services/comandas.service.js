const db = require('../data/db');

function crearComanda(body) {
    const { cliente, direccion, items } = body;

    // Validaciones super básicas
    if (!cliente || !cliente.nombre || cliente.nombre.length < 2) return { error: "Falta nombre cliente", status: 400 };
    if (!cliente.email) return { error: "Falta email", status: 400 };
    if (!items || items.length === 0) return { error: "Faltan items", status: 400 };

    let totalPedido = 0;
    let itemsProcesados = [];

    for (let item of items) {
        if (item.cantidad < 1) return { error: "Cantidad debe ser >= 1", status: 400 };
        
        let camiseta = db.camisetas.find(c => c.id === item.camisetald);
        if (!camiseta) return { error: `La camiseta ${item.camisetald} no existe`, status: 400 };
        if (!camiseta.tallas.includes(item.talla)) return { error: "Talla incorrecta", status: 400 };
        if (!camiseta.colores.includes(item.color)) return { error: "Color incorrecto", status: 400 };

        let subtotal = camiseta.precioBase * item.cantidad;
        totalPedido += subtotal;

        itemsProcesados.push({
            camisetald: camiseta.id,
            nombre: camiseta.nombre,
            talla: item.talla,
            color: item.color,
            cantidad: item.cantidad,
            precioUnitario: camiseta.precioBase,
            subtotal: subtotal
        });
    }

    const nuevaComanda = {
        id: db.getNewOrderId(),
        fecha: new Date().toISOString(),
        estado: "recibida",
        cliente,
        direccion,
        items: itemsProcesados,
        total: totalPedido
    };

    db.comandas.push(nuevaComanda);
    return { data: nuevaComanda, status: 201 };
}

function getComandas() {
    return db.comandas;
}

function getComandaById(id) {
    return db.comandas.find(c => c.id === id);
}

module.exports = { crearComanda, getComandas, getComandaById };