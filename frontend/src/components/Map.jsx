import React from 'react';
import '../styles/Map.css';

function Map({ routes, selectedRoute }) {
  return (
    <div className="map-container">
      <div className="map-placeholder">
        <p>🗺️ Mapa Interactivo</p>
        <p className="map-info">
          {selectedRoute 
            ? `Mostrando: Ruta ${selectedRoute.name}` 
            : 'Selecciona una ruta para ver el mapa'}
        </p>
      </div>
    </div>
  );
}

export default Map;