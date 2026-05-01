const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); 

// Datos
let productos = [
  { id: 1, nombre: "Monitor", precio: 2000 },
  { id: 2, nombre: "Mouse", precio: 50 }
];

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente 🚀');
});

// Ruta saludo
app.get('/saludo', (req, res) => {
  res.send('¡Hola! 👋 Bienvenido a mi servidor Ivan');
});

// GET - todos los productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

// GET - productos baratos
app.get('/productos/baratos', (req, res) => {
  const baratos = productos.filter(p => Number(p.precio) <= 200);
  res.json(baratos);
});

// GET - productos caros
app.get('/productos/caros', (req, res) => {
  const caros = productos.filter(p => Number(p.precio) > 200);
  res.json(caros);
});

// GET - producto por ID (SIEMPRE DESPUÉS)
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);

  if (producto) {
    res.json(producto);
  } else {
    res.status(404).send("Producto no encontrado");
  }
});

// POST - insertar producto
app.post('/productos', (req, res) => {
  const nuevo = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio
  };

  productos.push(nuevo);
  res.json(nuevo);
});

// PUT - actualizar producto
app.put('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);

  if (producto) {
    producto.nombre = req.body.nombre;
    producto.precio = req.body.precio;
    res.json(producto);
  } else {
    res.status(404).send("Producto no encontrado");
  }
});

// DELETE - eliminar producto
app.delete('/productos/:id', (req, res) => {
  productos = productos.filter(p => p.id != req.params.id);
  res.send("Producto eliminado");
});

// Servidor
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});