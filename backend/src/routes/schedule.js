const express = require('express');
const router = express.Router();

// GET /api/schedule/:routeId - Obtener horarios de una ruta
router.get('/:routeId', (req, res) => {
  try {
    const { routeId } = req.params;

    // Simular horarios
    const schedule = {
      routeId,
      weekday: ['06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00'],
      weekend: ['07:00', '07:45', '08:30', '09:15', '10:00'],
      holiday: ['08:00', '09:00', '10:00', '11:00', '12:00']
    };

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;