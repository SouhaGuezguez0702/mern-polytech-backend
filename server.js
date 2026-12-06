const dotenv = require('dotenv');
dotenv.config(); // En premier : les modules suivants lisent process.env

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const articleRoutes = require('./Router/articlesRoutes');
const userRoutes = require('./Router/userRoutes');
const aiRoutes = require('./Router/aiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // DNS Google + Cloudflare (requêtes SRV pour Atlas)
// CORS : localhost en dev + l'URL Vercel en production (CORS_ORIGINS)
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Origine bloquee par CORS_ORIGINS'));
  }
}));
app.use(express.json());
app.get('/', (req, res) => res.send('API MERN Polytech en ligne. Voir /api/health'));
// Sonde de disponibilité (Render)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// Routeurs
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);
app.use('/api/ai', aiRoutes);

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur MERN en ecoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur critique de demarrage du serveur :', err.message);
    process.exit(1);
  }
})();