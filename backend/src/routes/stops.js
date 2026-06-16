const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Datos simulados de paradas
const mockStops = [
  { id: uuidv4(), name: 'Centro Histórico', lat: 10.9905, lng: -74.7963, area: 'Centro' },
  { id: uuidv4(), name: 'Centro Comercial', lat: 10.9941, lng: -74.7774, area: 'Centro' },
  { id: uuidv4(), name: 'Parque Bolívar', lat: 10.9856, lng: -74.7949, area: 'Centro' },
  { id: uuidv4(), name: 'Estación Central', lat: 10.9768, lng: -74.7855, area: 'Sur' },
  { id: uuidv4(), name: 'Terminal de Transportes', lat: 10.9625, lng: -74.7951, area: 'Sur' }
];

// GET /api/stops - Obtener todas las paradas
router.get('/', (req, res) => {
  try {
    res.json(mockStops);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/stops/nearby - Obtener paradas cercanas
router.get('/nearby', (req, res) => {
  try {
    const { lat, lng, radius = 1 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        error: 'Missing parameters',
        message: 'lat and lng are required'
      });
    }

    // Simular búsqueda de paradas cercanas
    const nearby = mockStops.slice(0, 3);
    res.json(nearby);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;