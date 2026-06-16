/**
 * Tests para el servicio de Geolocalización
 * Prueba las funciones de obtención de ubicación y búsqueda de lugares cercanos
 */

import {
  getUserLocation,
  getUserLocationAndNearestPlace,
  findNearestPlace,
  getNearbyPlaces,
  BARRANQUILLA_PLACES
} from '../services/geolocation';

describe('Geolocation Service', () => {
  // Mock de navigator.geolocation
  const mockGeolocation = {
    getCurrentPosition: jest.fn()
  };

  beforeEach(() => {
    global.navigator.geolocation = mockGeolocation;
    jest.clearAllMocks();
  });

  describe('findNearestPlace', () => {
    test('debe encontrar el lugar más cercano', () => {
      // Coordenadas cerca del Centro Histórico
      const lat = 10.9905;
      const lng = -74.7963;

      const nearest = findNearestPlace(lat, lng);

      expect(nearest).toBeDefined();
      expect(nearest.name).toBe('Centro Histórico');
      expect(nearest.distance).toBeDefined();
      expect(parseFloat(nearest.distance)).toBeLessThan(0.1);
    });

    test('debe calcular distancia correctamente', () => {
      // Punto en el Centro Histórico
      const lat1 = 10.9905;
      const lng1 = -74.7963;

      const nearest = findNearestPlace(lat1, lng1);

      // La distancia debe ser positiva
      expect(parseFloat(nearest.distance)).toBeGreaterThanOrEqual(0);
    });

    test('debe encontrar el Centro Comercial como cercano', () => {
      // Punto entre Centro Histórico y Centro Comercial
      const lat = 10.9923;
      const lng = -74.7869;

      const nearest = findNearestPlace(lat, lng);

      expect(nearest).toBeDefined();
      // Podría ser Centro Histórico o Centro Comercial dependiendo de la proximidad
      expect(['Centro Histórico', 'Centro Comercial']).toContain(nearest.name);
    });
  });

  describe('getNearbyPlaces', () => {
    test('debe retornar lugares dentro del radio especificado', () => {
      const lat = 10.9905;
      const lng = -74.7963;
      const radiusKm = 2;

      const nearby = getNearbyPlaces(lat, lng, radiusKm);

      expect(Array.isArray(nearby)).toBe(true);
      expect(nearby.length).toBeGreaterThan(0);
    });

    test('debe retornar lugares ordenados por distancia', () => {
      const lat = 10.9905;
      const lng = -74.7963;

      const nearby = getNearbyPlaces(lat, lng, 5);

      // Verificar que está ordenado por distancia ascendente
      for (let i = 1; i < nearby.length; i++) {
        expect(nearby[i].distance).toBeGreaterThanOrEqual(nearby[i - 1].distance);
      }
    });

    test('debe retornar lista vacía si no hay lugares en el radio', () => {
      // Punto muy lejano de Barranquilla
      const lat = 50.0;
      const lng = 30.0;

      const nearby = getNearbyPlaces(lat, lng, 0.1);

      expect(Array.isArray(nearby)).toBe(true);
      expect(nearby.length).toBe(0);
    });

    test('debe usar radio por defecto de 2km', () => {
      const lat = 10.9905;
      const lng = -74.7963;

      const nearby = getNearbyPlaces(lat, lng);

      expect(Array.isArray(nearby)).toBe(true);
      // Verificar que todos están dentro de 2km
      nearby.forEach(place => {
        expect(place.distance).toBeLessThanOrEqual(2);
      });
    });

    test('debe retornar múltiples lugares en Barranquilla', () => {
      const lat = 10.9905;
      const lng = -74.7963;

      const nearby = getNearbyPlaces(lat, lng, 3);

      expect(nearby.length).toBeGreaterThan(1);
      // Verificar que tiene propiedades requeridas
      nearby.forEach(place => {
        expect(place).toHaveProperty('id');
        expect(place).toHaveProperty('name');
        expect(place).toHaveProperty('lat');
        expect(place).toHaveProperty('lng');
        expect(place).toHaveProperty('area');
        expect(place).toHaveProperty('distance');
      });
    });
  });

  describe('getUserLocation', () => {
    test('debe resolver con coordenadas cuando geolocalización es exitosa', async () => {
      const mockPosition = {
        coords: {
          latitude: 10.9905,
          longitude: -74.7963,
          accuracy: 50
        }
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success) => {
        success(mockPosition);
      });

      const result = await getUserLocation();

      expect(result).toHaveProperty('latitude', 10.9905);
      expect(result).toHaveProperty('longitude', -74.7963);
      expect(result).toHaveProperty('accuracy', 50);
    });

    test('debe rechazar si no hay permiso de ubicación', async () => {
      const mockError = {
        code: 1, // PERMISSION_DENIED
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success, error) => {
        error(mockError);
      });

      try {
        await getUserLocation();
        fail('Debería haber lanzado un error');
      } catch (err) {
        expect(err.message).toContain('Permiso de ubicación denegado');
      }
    });

    test('debe rechazar si la ubicación no está disponible', async () => {
      const mockError = {
        code: 2, // POSITION_UNAVAILABLE
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success, error) => {
        error(mockError);
      });

      try {
        await getUserLocation();
        fail('Debería haber lanzado un error');
      } catch (err) {
        expect(err.message).toContain('Ubicación no disponible');
      }
    });

    test('debe rechazar si se agota el tiempo de espera', async () => {
      const mockError = {
        code: 3, // TIMEOUT
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success, error) => {
        error(mockError);
      });

      try {
        await getUserLocation();
        fail('Debería haber lanzado un error');
      } catch (err) {
        expect(err.message).toContain('Tiempo de espera agotado');
      }
    });

    test('debe rechazar si geolocalización no está disponible', async () => {
      global.navigator.geolocation = null;

      try {
        await getUserLocation();
        fail('Debería haber lanzado un error');
      } catch (err) {
        expect(err.message).toContain('Geolocalización no disponible');
      }
    });
  });

  describe('getUserLocationAndNearestPlace', () => {
    test('debe retornar ubicación y lugar más cercano exitosamente', async () => {
      const mockPosition = {
        coords: {
          latitude: 10.9905,
          longitude: -74.7963,
          accuracy: 50
        }
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success) => {
        success(mockPosition);
      });

      const result = await getUserLocationAndNearestPlace();

      expect(result.success).toBe(true);
      expect(result.location).toBeDefined();
      expect(result.nearestPlace).toBeDefined();
      expect(result.nearestPlace.name).toBe('Centro Histórico');
      expect(result.error).toBeUndefined();
    });

    test('debe retornar error cuando falla la geolocalización', async () => {
      const mockError = {
        code: 1,
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success, error) => {
        error(mockError);
      });

      const result = await getUserLocationAndNearestPlace();

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
      expect(result.location).toBeUndefined();
      expect(result.nearestPlace).toBeUndefined();
    });

    test('debe incluir información de distancia al lugar más cercano', async () => {
      const mockPosition = {
        coords: {
          latitude: 10.9900,
          longitude: -74.7960,
          accuracy: 30
        }
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success) => {
        success(mockPosition);
      });

      const result = await getUserLocationAndNearestPlace();

      expect(result.success).toBe(true);
      expect(result.nearestPlace.distance).toBeDefined();
      expect(typeof result.nearestPlace.distance).toBe('string');
      expect(parseFloat(result.nearestPlace.distance)).toBeLessThan(1);
    });
  });

  describe('BARRANQUILLA_PLACES', () => {
    test('debe contener lugares válidos de Barranquilla', () => {
      expect(Array.isArray(BARRANQUILLA_PLACES)).toBe(true);
      expect(BARRANQUILLA_PLACES.length).toBeGreaterThan(0);
    });

    test('cada lugar debe tener propiedades requeridas', () => {
      BARRANQUILLA_PLACES.forEach(place => {
        expect(place).toHaveProperty('id');
        expect(place).toHaveProperty('name');
        expect(place).toHaveProperty('lat');
        expect(place).toHaveProperty('lng');
        expect(place).toHaveProperty('area');
        expect(typeof place.id).toBe('number');
        expect(typeof place.name).toBe('string');
        expect(typeof place.lat).toBe('number');
        expect(typeof place.lng).toBe('number');
        expect(typeof place.area).toBe('string');
      });
    });

    test('debe contener lugares icónicos de Barranquilla', () => {
      const placeNames = BARRANQUILLA_PLACES.map(p => p.name);
      
      expect(placeNames).toContain('Centro Histórico');
      expect(placeNames).toContain('Centro Comercial');
      expect(placeNames).toContain('Parque Bolívar');
      expect(placeNames).toContain('Estación Central');
      expect(placeNames).toContain('Terminal de Transportes');
    });

    test('las coordenadas deben estar en rango válido', () => {
      BARRANQUILLA_PLACES.forEach(place => {
        // Barranquilla está aproximadamente en latitud 10.9 - 11.0
        // y longitud -74.7 - -74.8
        expect(place.lat).toBeGreaterThan(10.8);
        expect(place.lat).toBeLessThan(11.1);
        expect(place.lng).toBeGreaterThan(-74.9);
        expect(place.lng).toBeLessThan(-74.7);
      });
    });
  });

  describe('Casos de uso del usuario', () => {
    test('usuario busca ruta desde su ubicación actual al Centro Comercial', async () => {
      const mockPosition = {
        coords: {
          latitude: 10.9905,
          longitude: -74.7963,
          accuracy: 50
        }
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success) => {
        success(mockPosition);
      });

      // Simular flujo de usuario
      const locationResult = await getUserLocationAndNearestPlace();
      
      expect(locationResult.success).toBe(true);
      expect(locationResult.nearestPlace.name).toBe('Centro Histórico');

      // Usuario selecciona Centro Comercial como destino
      const destination = BARRANQUILLA_PLACES.find(p => p.name === 'Centro Comercial');
      
      expect(destination).toBeDefined();
      expect(destination.name).toBe('Centro Comercial');
    });

    test('usuario en zona desconocida encuentra lugar cercano', async () => {
      // Usuario está en coordenadas genéricas dentro de Barranquilla
      const mockPosition = {
        coords: {
          latitude: 10.98,
          longitude: -74.79,
          accuracy: 50
        }
      };

      mockGeolocation.getCurrentPosition.mockImplementation((success) => {
        success(mockPosition);
      });

      const result = await getUserLocationAndNearestPlace();

      expect(result.success).toBe(true);
      // Debe encontrar un lugar cercano
      expect(result.nearestPlace.distance).toBeDefined();
      expect(parseFloat(result.nearestPlace.distance)).toBeLessThan(5);
    });

    test('usuario ve lugares disponibles dentro de 1km', () => {
      const userLat = 10.9905;
      const userLng = -74.7963;

      const nearby = getNearbyPlaces(userLat, userLng, 1);

      expect(nearby.length).toBeGreaterThan(0);
      // Todos deben estar dentro de 1km
      nearby.forEach(place => {
        expect(parseFloat(place.distance)).toBeLessThanOrEqual(1);
      });
    });
  });
});
