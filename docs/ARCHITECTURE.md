# Arquitectura MiRutaBAQ

## 🏗️ Diagrama General

```
┌─────────────────────────────────────────┐
│         CLIENTE (Web/Mobile)            │
│  React App + Tailwind CSS + Leaflet     │
└──────────────────┬──────────────────────┘
                   │
                   ↓
         ┌─────────────────────┐
         │   API Gateway       │
         │  (CORS, Auth, etc)  │
         └──────────┬──────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ↓           ↓           ↓
   ┌────────┐ ┌────────┐ ┌────────┐
   │ Routes │ │ Stops  │ │Schedule│
   │ API    │ │ API    │ │ API    │
   └────┬───┘ └────┬───┘ └────┬───┘
        │          │          │
        └──────────┼──────────┘
                   │
                   ↓
         ┌─────────────────────┐
         │   Base de Datos     │
         │   (SQLite/MongoDB)  │
         └─────────────────────┘
```

## 📂 Estructura de Carpetas

### Frontend
```
frontend/
├── src/
│   ├── components/       # Componentes React
│   │   ├── SearchRoute.jsx
│   │   ├── RouteResults.jsx
│   │   ├── Map.jsx
│   │   └── Navigation.jsx
│   ├── styles/          # CSS files
│   ├── services/        # API calls
│   ├── App.jsx
│   └── index.jsx
├── public/              # Archivos estáticos
└── package.json
```

### Backend
```
backend/
├── src/
│   ├── routes/          # Rutas API
│   │   ├── routes.js
│   │   ├── stops.js
│   │   └── schedule.js
│   ├── controllers/     # Lógica de negocio
│   ├── models/          # Modelos de datos
│   ├── middleware/      # Middleware (auth, cors, etc)
│   └── server.js        # Punto de entrada
├── tests/               # Tests
└── package.json
```

## 🔌 Endpoints API

### Routes
- `GET /api/routes` - Buscar rutas
  - Query: `origin`, `destination`
  - Response: Array de rutas

- `GET /api/routes/:id` - Detalles de una ruta

### Stops
- `GET /api/stops` - Listar todas las paradas
- `GET /api/stops/nearby` - Paradas cercanas
  - Query: `lat`, `lng`, `radius`

### Schedule
- `GET /api/schedule/:routeId` - Horarios de una ruta

## 🔐 Seguridad

- [x] CORS habilitado
- [ ] Autenticación (JWT)
- [ ] Rate limiting
- [ ] Input validation
- [ ] HTTPS en producción

## 📊 Base de Datos

### Tabla: routes
```sql
CREATE TABLE routes (
  id UUID PRIMARY KEY,
  name VARCHAR(50),
  origin VARCHAR(255),
  destination VARCHAR(255),
  distance FLOAT,
  duration INT,
  stops INT,
  fare INT,
  active BOOLEAN
);
```

### Tabla: stops
```sql
CREATE TABLE stops (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  latitude FLOAT,
  longitude FLOAT,
  area VARCHAR(100)
);
```

### Tabla: schedule
```sql
CREATE TABLE schedule (
  id UUID PRIMARY KEY,
  route_id UUID,
  day_type VARCHAR(20), -- weekday, weekend, holiday
  departure_time VARCHAR(10),
  FOREIGN KEY (route_id) REFERENCES routes(id)
);
```

## 🚀 Deployment

### Development
```bash
cd backend && npm run dev
cd frontend && npm start
```

### Production
```bash
npm run build
npm start
```

## 📈 Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Bundle Size: < 500KB
