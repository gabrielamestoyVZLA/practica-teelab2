# API TeeLab - Práctica 2

## Cómo arrancar el proyecto
1. Instalar las dependencias con el comando: `npm i`
2. Arrancar el servidor con: `node server.js` (o `npm run dev`)

## Lista de Endpoints

### Catálogo
* **GET /api/camisetas**: Devuelve el catálogo entero. Admite filtros como `?talla=S`, `?color=negro`, `?tag=nuevo` o `?q=palabra`. También ordenación con `?sort=precio_asc`.
* **GET /api/camisetas/:id**: Devuelve los datos de una camiseta concreta por su ID (ej: /api/camisetas/TSH01).

### Comandas (Pedidos)
* **POST /api/comandas**: Crea una nueva comanda. Hay que enviar el body en formato JSON con cliente, dirección e items.
* **GET /api/comandas**: Devuelve la lista de todas las comandas guardadas.
* **GET /api/comandas/:id**: Devuelve el ticket de una comanda en concreto por su ID.