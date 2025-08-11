import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// Definir __dirname para ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Puerto
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos de la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Rutas HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Rutas API
app.get('/api/data', (req, res) => {
  res.json({ nombre: "Saul", edad: 25, lenguaje: "Node.js" });
});

app.post('/api/enviar', (req, res) => {
  const { nombre } = req.body;
  res.send(`Hola ${nombre}, tus datos fueron recibidos correctamente ✅`);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
