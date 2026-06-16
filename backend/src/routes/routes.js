const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Datos simulados de rutas
const mockRoutes = [
  {
    id: uuidv4(),
    name: 'A1',
    origin: 'Centro Histórico',
    destination: 'Centro Comercial',
    distance: 5.2,
    duration: 25,
    stops: 8,
    fare: 3500,
    nextDeparture: '15 min',
    schedule: ['06:00', '06:30', '07:00', '07:30', '08:00']
  },
  {
    id: uuidv4(),
    name: 'B2',
    origin: 'Centro Histórico',
    destination: 'Centro Comercial',
    distance: 6.1,
    duration: 35,
    stops: 12,
    fare: 3500,
    nextDeparture: '8 min',
    schedule: ['06:15', '06:45', '07:15', '07:45', '08:15']
  },
  {
    id: uuidv4(),
    name: 'C3',
    origin: 'Centro Histórico',
    destination: 'Centro Comercial',
    distance: 4.8,
    duration: 20,
    stops: 6,
    fare: 3500,
    nextDeparture: '22 min',
    schedule: ['06:10', '06:40', '07:10', '07:40', '08:10']
  }
];

// GET /api/routes - Búsqueda de rutas
router.get('/', (req, res) => {
  try {
    const { origin, destination } = req.query;

    // Validación de parámetros
    if (!origin || !destination) {
      return res.status(400).json({
        error: 'Missing parameters',
        message: 'origin and destination are required'
      });
    }

    // Simular búsqueda
    const results = mockRoutes.filter(route =>
      route.origin.toLowerCase().includes(origin.toLowerCase()) &&
      route.destination.toLowerCase().includes(destination.toLowerCase())
    );

    if (results.length === 0) {
      return res.status(404).json({
        error: 'No routes found',
        message: `No routes found from ${origin} to ${destination}`
      });
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
});

// GET /api/routes/:id - Obtener detalles de una ruta
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const route = mockRoutes.find(r => r.id === id);

    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    res.json(route);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;