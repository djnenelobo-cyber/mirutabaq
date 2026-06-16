import React from 'react';
import '../styles/RouteResults.css';

function RouteResults({ routes, onSelectRoute }) {
  if (routes.length === 0) {
    return (
      <div className="no-results">
        <p>No se encontraron rutas. Intenta otra búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="route-results">
      <h2>Rutas Disponibles ({routes.length})</h2>
      <div className="routes-list">
        {routes.map((route) => (
          <div 
            key={route.id} 
            className="route-card"
            onClick={() => onSelectRoute(route)}
            role="button"
            tabIndex={0}
            aria-label={`Ruta ${route.name}: ${route.duration} minutos`}
          >
            <div className="route-header">
              <h3>Ruta {route.name}</h3>
              <span className="route-time">{route.duration} min</span>
            </div>
            <p className="route-stops">Paradas: {route.stops}</p>
            <p className="route-distance">Distancia: {route.distance} km</p>
            <p className="route-fare">Tarifa: ${route.fare}</p>
            <div className="route-schedule">
              <span>Próxima salida: {route.nextDeparture}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RouteResults;