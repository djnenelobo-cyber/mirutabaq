import React, { useState } from 'react';
import { getUserLocationAndNearestPlace, BARRANQUILLA_PLACES } from '../services/geolocation';
import '../styles/SearchRoute.css';

function SearchRoute({ onSearch, loading }) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [geoLoading, setGeoLoading] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const [filteredOriginSuggestions, setFilteredOriginSuggestions] = useState([]);
  const [filteredDestinationSuggestions, setFilteredDestinationSuggestions] = useState([]);

  // Manejar cambios en el campo de origen
  const handleOriginChange = (e) => {
    const value = e.target.value;
    setOrigin(value);
    setLocationError(null);

    if (value.trim()) {
      const filtered = BARRANQUILLA_PLACES.filter(place =>
        place.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOriginSuggestions(filtered);
      setShowOriginSuggestions(true);
    } else {
      setShowOriginSuggestions(false);
    }
  };

  // Manejar cambios en el campo de destino
  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);

    if (value.trim()) {
      const filtered = BARRANQUILLA_PLACES.filter(place =>
        place.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredDestinationSuggestions(filtered);
      setShowDestinationSuggestions(true);
    } else {
      setShowDestinationSuggestions(false);
    }
  };

  // Seleccionar sugerencia de origen
  const selectOriginSuggestion = (place) => {
    setOrigin(place.name);
    setShowOriginSuggestions(false);
    setFilteredOriginSuggestions([]);
  };

  // Seleccionar sugerencia de destino
  const selectDestinationSuggestion = (place) => {
    setDestination(place.name);
    setShowDestinationSuggestions(false);
    setFilteredDestinationSuggestions([]);
  };

  // Obtener ubicación del usuario
  const handleGetMyLocation = async () => {
    setGeoLoading(true);
    setLocationError(null);

    try {
      const result = await getUserLocationAndNearestPlace();

      if (result.success) {
        setOrigin(result.nearestPlace.name);
        setShowOriginSuggestions(false);
        console.log('📍 Ubicación obtenida:', {
          latitude: result.location.latitude,
          longitude: result.location.longitude,
          nearest: result.nearestPlace.name,
          distance: result.nearestPlace.distance
        });
      } else {
        setLocationError(result.error);
      }
    } catch (error) {
      setLocationError('Error al obtener tu ubicación');
      console.error('Error:', error);
    } finally {
      setGeoLoading(false);
    }
  };

  // Invertir origen y destino
  const handleSwapLocations = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  // Enviar búsqueda
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!origin.trim() || !destination.trim()) {
      setLocationError('Por favor completa los campos de ORIGEN y DESTINO');
      return;
    }

    if (origin.trim() === destination.trim()) {
      setLocationError('El origen y destino no pueden ser iguales');
      return;
    }

    setLocationError(null);
    onSearch(origin, destination);
  };

  return (
    <div className="search-route">
      <h1>🚌 MiRutaBAQ</h1>
      <p className="subtitle">Encuentra tu ruta en Barranquilla</p>

      {locationError && (
        <div className="error-message" role="alert">
          ⚠️ {locationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="origin">📍 Desde dónde</label>
          <div className="input-wrapper">
            <input
              id="origin"
              type="text"
              placeholder="Ej: Centro Histórico"
              value={origin}
              onChange={handleOriginChange}
              onFocus={() => origin && setShowOriginSuggestions(true)}
              disabled={loading || geoLoading}
              className="form-input"
              aria-label="Campo de origen"
              aria-autocomplete="list"
              aria-expanded={showOriginSuggestions}
            />
            <button
              type="button"
              onClick={handleGetMyLocation}
              disabled={loading || geoLoading}
              className="location-btn"
              title="Obtener mi ubicación actual"
              aria-label="Obtener mi ubicación actual"
            >
              {geoLoading ? '⏳' : '📍'}
            </button>
          </div>

          {showOriginSuggestions && filteredOriginSuggestions.length > 0 && (
            <ul className="suggestions-list" role="listbox">
              {filteredOriginSuggestions.map((place) => (
                <li
                  key={place.id}
                  onClick={() => selectOriginSuggestion(place)}
                  role="option"
                  className="suggestion-item"
                >
                  <span className="place-icon">📍</span>
                  <span className="place-name">{place.name}</span>
                  <span className="place-area">{place.area}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={handleSwapLocations}
          disabled={loading || geoLoading || !origin || !destination}
          className="swap-btn"
          title="Invertir origen y destino"
          aria-label="Invertir origen y destino"
        >
          🔄
        </button>

        <div className="form-group">
          <label htmlFor="destination">🎯 A dónde vas</label>
          <div className="input-wrapper">
            <input
              id="destination"
              type="text"
              placeholder="Ej: Centro Comercial"
              value={destination}
              onChange={handleDestinationChange}
              onFocus={() => destination && setShowDestinationSuggestions(true)}
              disabled={loading || geoLoading}
              className="form-input"
              aria-label="Campo de destino"
              aria-autocomplete="list"
              aria-expanded={showDestinationSuggestions}
            />
          </div>

          {showDestinationSuggestions && filteredDestinationSuggestions.length > 0 && (
            <ul className="suggestions-list" role="listbox">
              {filteredDestinationSuggestions.map((place) => (
                <li
                  key={place.id}
                  onClick={() => selectDestinationSuggestion(place)}
                  role="option"
                  className="suggestion-item"
                >
                  <span className="place-icon">🎯</span>
                  <span className="place-name">{place.name}</span>
                  <span className="place-area">{place.area}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || geoLoading}
          className="search-button"
          aria-label="Buscar rutas de transporte"
        >
          {loading ? (
            <>
              <span className="spinner"></span> Buscando...
            </>
          ) : (
            '🔍 Buscar'
          )}
        </button>
      </form>

      <p className="info-text">
        ✨ Tip: Usa "Mi ubicación" para encontrar rutas desde donde estés
      </p>
    </div>
  );
}

export default SearchRoute;
