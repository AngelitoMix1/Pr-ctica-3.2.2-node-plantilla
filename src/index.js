const express = require('express');
const app = express();

// Middleware para que nuestra API entienda formato JSON
app.use(express.json());

// Ruta principal de prueba
app.get('/', (req, res) => {
    res.send('API base');
});

// Levantar el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});