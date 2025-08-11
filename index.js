const express = require('express');
const router = express.Router();

// Ruta 1 - Inicio
router.get('/', (req, res) => {
    res.send('Bienvenido a mi primera página con Node.js 🚀');
});

// Ruta 2 - Acerca de
router.get('/about', (req, res) => {
    res.send('Esta es la página de Acerca de.');
});

// Ruta 3 - Contacto
router.get('/contact', (req, res) => {
    res.send('Página de Contacto: contacto@miweb.com');
});

// Ruta 4 - Datos en JSON
router.get('/api/data', (req, res) => {
    res.json({ nombre: "Saul", edad: 25, lenguaje: "Node.js" });
});

// Ruta 5 - Recibir datos por POST
router.post('/api/enviar', (req, res) => {
    const { nombre } = req.body;
    res.send(`Hola ${nombre}, tus datos fueron recibidos correctamente ✅`);
});

module.exports = router;
