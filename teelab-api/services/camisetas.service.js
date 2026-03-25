const db = require('../data/db');

function getCamisetas(query) {
    let result = [...db.camisetas];

    // Filtros
    if (query.talla) result = result.filter(c => c.tallas.includes(query.talla));
    if (query.color) result = result.filter(c => c.colores.includes(query.color));
    if (query.tag) result = result.filter(c => c.tags.includes(query.tag));
    if (query.q) {
        const busqueda = query.q.toLowerCase();
        result = result.filter(c => c.nombre.toLowerCase().includes(busqueda) || c.descripcion.toLowerCase().includes(busqueda));
    }

    // Ordenar
    if (query.sort) {
        if (query.sort === 'precio_asc') result.sort((a, b) => a.precioBase - b.precioBase);
        else if (query.sort === 'precio_desc') result.sort((a, b) => b.precioBase - a.precioBase);
        else if (query.sort === 'nombre_asc') result.sort((a, b) => a.nombre.localeCompare(b.nombre));
        else if (query.sort === 'nombre_desc') result.sort((a, b) => b.nombre.localeCompare(a.nombre));
        else return { error: "Sort no reconocido", status: 400 };
    }

    return { data: result, status: 200 };
}

function getCamisetaById(id) {
    const camiseta = db.camisetas.find(c => c.id === id);
    if (!camiseta) return { error: "Camiseta no encontrada", status: 404 };
    return { data: camiseta, status: 200 };
}

module.exports = { getCamisetas, getCamisetaById };