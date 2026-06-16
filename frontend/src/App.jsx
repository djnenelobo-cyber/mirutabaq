import React, { useState } from 'react';
import SearchRoute from './components/SearchRoute';
import RouteResults from './components/RouteResults';
import Map from './components/Map';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  const handleSearchRoute = async (origin, destination) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/routes?origin=${origin}&destination=${destination}`);
      const data = await response.json();
      setRoutes(data);
    } catch (error) {
      console.error('Error fetching routes:', error);
      alert('Error al buscar rutas. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Navigation />
      <div className="app-container">
        <div className="search-section">
          <SearchRoute onSearch={handleSearchRoute} loading={loading} />
        </div>
        <div className="main-content">
          <div className="map-section">
            <Map routes={routes} selectedRoute={selectedRoute} />
          </div>
          <div className="results-section">
            <RouteResults routes={routes} onSelectRoute={setSelectedRoute} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;