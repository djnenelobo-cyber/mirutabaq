/**
 * Servicio de Geolocalización
 * Obtiene la ubicación del usuario y encuentra el lugar más cercano en Barranquilla
 */

// Barranquilla Landmarks con coordenadas
export const BARRANQUILLA_PLACES = [
  {
    id: 1,
    name: 'Centro Histórico',
    lat: 10.9905,
    lng: -74.7963,
    area: 'Centro',
    distance: null
  },
  {
    id: 2,
    name: 'Centro Comercial',
    lat: 10.9941,
    lng: -74.7774,
    area: 'Centro',
    distance: null
  },
  {
    id: 3,
    name: 'Parque Bolívar',
    lat: 10.9856,
    lng: -74.7949,
    area: 'Centro',
    distance: null
  },
  {
    id: 4,
    name: 'Estación Central',
    lat: 10.9768,
    lng: -74.7855,
    area: 'Sur',
    distance: null
  },
  {
    id: 5,
    name: 'Terminal de Transportes',
    lat: 10.9625,
    lng: -74.7951,
    area: 'Sur',
    distance: null
  },
  {
    id: 6,
    name: 'Paseo de la Muralla',
    lat: 10.9972,
    lng: -74.7852,
    area: 'Centro',
    distance: null
  },
  {
    id: 7,
    name: 'Carrefour Paseo Bolívar',
    lat: 10.9805,
    lng: -74.7931,
    area: 'Centro',
    distance: null
  },
  {
    id: 8,
    name: 'Hospital Metropolitano',
    lat: 10.9745,
    lng: -74.7889,
    area: 'Centro',
    distance: null
  },
  {
    id: 9,
    name: 'Universidad del Atlántico',
    lat: 10.9652,
    lng: -74.8145,
    area: 'Sur',
    distance: null
  },
  {
    id: 10,
    name: 'Aeropuerto (AERD)',
    lat: 10.8906,
    lng: -74.7782,
    area: 'Zona Sur',
    distance: null
  }
];

/**
 * Calcula la distancia entre dos coordenadas usando la fórmula de Haversine
 * @param {number} lat1 - Latitud del punto 1
 * @param {number} lon1 - Longitud del punto 1
 * @param {number} lat2 - Latitud del punto 2
 * @param {number} lon2 - Longitud del punto 2
 * @returns {number} Distancia en kilómetros
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radio de la Tierra en km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Obtiene la ubicación actual del usuario
 * @returns {Promise} Promesa con coordenadas {latitude, longitude}
 */
export function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalización no disponible en tu navegador'));
      return;
    }

    const options = {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        let message = 'Error al obtener tu ubicación';
        
        if (error.code === error.PERMISSION_DENIED) {
          message = 'Permiso de ubicación denegado. Actívalo en tu navegador.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = 'Ubicación no disponible. Intenta en otro lugar.';
        } else if (error.code === error.TIMEOUT) {
          message = 'Tiempo de espera agotado. Intenta de nuevo.';
        }
        
        reject(new Error(message));
      },
      options
    );
  });
}

/**
 * Encuentra el lugar más cercano a las coordenadas dadas
 * @param {number} latitude - Latitud actual
 * @param {number} longitude - Longitud actual
 * @returns {Object} Lugar más cercano con distancia
 */
export function findNearestPlace(latitude, longitude) {
  let nearest = null;
  let minDistance = Infinity;

  BARRANQUILLA_PLACES.forEach((place) => {
    const distance = calculateDistance(
      latitude,
      longitude,
      place.lat,
      place.lng
    );
    
    if (distance < minDistance) {
      minDistance = distance;
      nearest = { ...place, distance: distance.toFixed(2) };
    }
  });

  return nearest;
}

/**
 * Obtiene lugares cercanos dentro de un radio específico
 * @param {number} latitude - Latitud actual
 * @param {number} longitude - Longitud actual
 * @param {number} radiusKm - Radio en kilómetros (por defecto 2km)
 * @returns {Array} Array de lugares cercanos ordenados por distancia
 */
export function getNearbyPlaces(latitude, longitude, radiusKm = 2) {
  const nearby = BARRANQUILLA_PLACES
    .map((place) => ({
      ...place,
      distance: calculateDistance(
        latitude,
        longitude,
        place.lat,
        place.lng
      )
    }))
    .filter((place) => place.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance);

  return nearby;
}

/**
 * Obtiene la ubicación del usuario y el lugar más cercano
 * Función principal que combina todo
 * @returns {Promise} Objeto con {location, nearestPlace}
 */
export async function getUserLocationAndNearestPlace() {
  try {
    const location = await getUserLocation();
    const nearestPlace = findNearestPlace(location.latitude, location.longitude);
    
    return {
      location,
      nearestPlace,
      success: true
    };
  } catch (error) {
    return {
      error: error.message,
      success: false
    };
  }
}
