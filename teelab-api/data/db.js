const productosJSON = [
  { "id": "TSH01", "nombre": "MACACARENA", "descripcion": "Quan balles sense vergonya i el ritme et domina.", "precioBase": 19.95, "tallas": ["S", "M", "L", "XL"], "colores": ["blanco", "negro", "mostaza"], "tags": ["nuevo"] },
  { "id": "TSH02", "nombre": "NINETIES MODE", "descripcion": "Un homenatge pixelat als anys 90.", "precioBase": 21.50, "tallas": ["S", "M", "L", "XL", "XXL"], "colores": ["gris", "negro"], "tags": ["retro"] },
  { "id": "TSH03", "nombre": "RESERVOIR INVADERS", "descripcion": "Quan Tarantino coneix els videojocs clàssics.", "precioBase": 22.90, "tallas": ["M", "L", "XL"], "colores": ["azul", "negro"], "tags": ["edicion-especial"] },
  { "id": "TSH04", "nombre": "VITRUVIAN CODE", "descripcion": "Art, codi i proporció perfecta.", "precioBase": 24.00, "tallas": ["S", "M", "L", "XL"], "colores": ["blanco", "negro"], "tags": ["premium"] }
];

let comandas = [];
let orderCounter = 1;

module.exports = {
  camisetas: productosJSON,
  comandas,
  getNewOrderId: () => {
    const id = `ORD-000${orderCounter}`;
    orderCounter++;
    return id;
  }
};