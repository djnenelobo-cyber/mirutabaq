const express = require('express');
const cors = require('cors');
require('dotenv').config();
const routesRouter = require('./routes/routes');
const stopsRouter = require('./routes/stops');
const scheduleRouter = require('./routes/schedule');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/routes', routesRouter);
app.use('/api/stops', stopsRouter);
app.use('/api/schedule', scheduleRouter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`🚌 MiRutaBAQ API running on http://localhost:${PORT}`);
});

module.exports = app;