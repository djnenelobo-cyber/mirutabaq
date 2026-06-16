import React from 'react';
import '../styles/Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">🚌 MiRutaBAQ</div>
        <ul className="nav-menu">
          <li><a href="#home">Inicio</a></li>
          <li><a href="#routes">Rutas</a></li>
          <li><a href="#favorites">Favoritos</a></li>
          <li><a href="#help">Ayuda</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;