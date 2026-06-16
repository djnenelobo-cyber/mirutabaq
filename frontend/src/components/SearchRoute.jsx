import React, { useState } from 'react';
import '../styles/SearchRoute.css';

function SearchRoute({ onSearch, loading }) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) {
      alert('Por favor completa los campos de origen y destino');
      return;
    }
    onSearch(origin, destination);
  };

  return (
    <div className="search-route">
      <h1>🚌 MiRutaBAQ</h1>
      <p className="subtitle">Encuentra tu ruta en Barranquilla</p>
      
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="origin">Origen</label>
          <input
            id="origin"
            type="text"
            placeholder="Ej: Centro Histórico"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            disabled={loading}
            className="form-input"
            aria-label="Campo de origen"
          />
        </div>

        <div className="form-group">
          <label htmlFor="destination">Destino</label>
          <input
            id="destination"
            type="text"
            placeholder="Ej: Centro Comercial"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            disabled={loading}
            className="form-input"
            aria-label="Campo de destino"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="search-button"
          aria-label="Buscar rutas de transporte"
        >
          {loading ? 'Buscando...' : '🔍 Buscar Rutas'}
        </button>
      </form>
    </div>
  );
}

export default SearchRoute;