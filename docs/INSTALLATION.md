# 🚀 GUÍA DE INSTALACIÓN Y EJECUCIÓN - MiRutaBAQ

**Última actualización:** 16 de Junio de 2026

---

## 📋 REQUISITOS PREVIOS

### Sistema Operativo
- Windows 10+ / macOS 10.15+ / Linux (Ubuntu 20.04+)

### Software Requerido
```bash
✅ Node.js >= 16.0.0
✅ npm >= 8.0.0 (incluido con Node.js)
✅ Git
✅ Un navegador moderno (Chrome, Firefox, Safari, Edge)
```

### Verificar Instalación
```bash
node --version
npm --version
git --version
```

---

## 📥 PASO 1: CLONAR EL REPOSITORIO

```bash
# Clonar el repositorio
git clone https://github.com/djnenelobo-cyber/mirutabaq.git

# Entrar en la carpeta
cd mirutabaq

# Verificar estructura
ls -la
```

**Estructura esperada:**
```
mirutabaq/
├── frontend/
├── backend/
├── tests/
├── docs/
├── data/
├── package.json
├── .gitignore
└── README.md
```

---

## 🔧 PASO 2: INSTALAR DEPENDENCIAS

### Backend
```bash
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Verificar instalación
ls node_modules
```

**Dependencias instaladas:**
- express: Framework web
- cors: CORS middleware
- dotenv: Variables de entorno
- uuid: Generador de IDs
- nodemon: Auto-reload (dev)
- jest: Testing framework

### Frontend
```bash
# Volver a la raíz
cd ..

# Navegar al directorio frontend
cd frontend

# Instalar dependencias
npm install

# Verificar instalación
ls node_modules
```

**Dependencias instaladas:**
- react: Librería UI
- react-dom: Renderizado DOM
- react-router-dom: Enrutamiento
- leaflet: Mapas
- react-leaflet: Componentes de mapas
- axios: HTTP client
- tailwindcss: CSS framework

---

## ⚙️ PASO 3: CONFIGURAR VARIABLES DE ENTORNO

### Backend (.env)
```bash
# Crear archivo .env en la carpeta backend
cd backend
touch .env
```

**Contenido de `backend/.env`:**
```env
PORT=3001
NODE_ENV=development
API_URL=http://localhost:3001

# Configuración de base de datos (opcional)
# DATABASE_URL=sqlite://./data.db

# CORS
CORS_ORIGIN=http://localhost:3000

# Logs
LOG_LEVEL=debug
```

### Frontend (.env)
```bash
# Crear archivo .env en la carpeta frontend
cd ../frontend
touch .env.local
```

**Contenido de `frontend/.env.local`:**
```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENV=development
REACT_APP_VERSION=2.0.0

# Google Maps (opcional para futuro)
# REACT_APP_GOOGLE_MAPS_KEY=your_key_here
```

---

## 🏃 PASO 4: EJECUTAR LA APLICACIÓN

### Opción A: Ejecutar en Paralelo (Recomendado)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Esperado:**
```
🚌 MiRutaBAQ API running on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Esperado:**
```
Compiled successfully!
You can now view mirutabaq in the browser.
Local: http://localhost:3000
```

### Opción B: Ejecutar desde la Raíz

```bash
# Desde la carpeta mirutabaq
npm run dev
```

### Opción C: Modo Producción

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm start
```

---

## 🧪 PASO 5: EJECUTAR TESTS

### Tests del Servicio de Geolocalización

```bash
# Desde la carpeta frontend
cd frontend

# Ejecutar tests
npm test -- src/services/geolocation.test.js

# Ver cobertura
npm test -- --coverage src/services/geolocation.test.js
```

**Esperado:**
```
PASS  src/services/geolocation.test.js
  Geolocation Service
    findNearestPlace
      ✓ debe encontrar el lugar más cercano (5ms)
      ✓ debe calcular distancia correctamente (2ms)
      ✓ debe encontrar el Centro Comercial como cercano (3ms)
    ...
    
Test Suites: 1 passed, 1 total
Tests:       40 passed, 40 total
Snapshots:   0 total
Time:        5.234 s
```

### Todos los Tests

```bash
npm test
```

### Tests con Watch Mode

```bash
npm test -- --watch
```

---

## 🌐 ACCEDER A LA APLICACIÓN

### URLs Disponibles

```
Frontend:  http://localhost:3000
Backend:   http://localhost:3001

Endpoints API:
  GET    http://localhost:3001/api/health
  GET    http://localhost:3001/api/routes?origin=...&destination=...
  GET    http://localhost:3001/api/stops
  GET    http://localhost:3001/api/schedule/:routeId
```

### Probar Endpoints (curl)

```bash
# Health Check
curl http://localhost:3001/api/health

# Buscar Rutas
curl "http://localhost:3001/api/routes?origin=Centro+Historico&destination=Centro+Comercial"

# Obtener Paradas
curl http://localhost:3001/api/stops

# Paradas Cercanas
curl "http://localhost:3001/api/stops/nearby?lat=10.9905&lng=-74.7963&radius=2"
```

---

## 🐛 SOLUCIONAR PROBLEMAS

### Error: Port 3000/3001 Already in Use

```bash
# Matar el proceso en el puerto
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows

# O usar puerto diferente
PORT=3002 npm start
```

### Error: npm command not found

```bash
# Reinstalar Node.js desde https://nodejs.org
# Verificar instalación
node -v
npm -v
```

### Error: Module not found

```bash
# Limpiar y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error: Geolocation permission denied

```javascript
// En navegador:
// Chrome: Settings > Privacy > Site Settings > Location
// Firefox: Preferences > Privacy > Permissions > Location
// Safari: Preferences > Security > Allow location access
```

### Error: CORS error en frontend

```bash
# Verificar que el backend está corriendo en :3001
# Verificar que CORS_ORIGIN en .env es correcto
# Reiniciar ambos servidores
```

---

## 📊 VERIFICAR INSTALACIÓN

```bash
# Crear script de verificación
cat > verify.sh << 'EOF'
#!/bin/bash

echo "🔍 Verificando MiRutaBAQ..."
echo ""

echo "✓ Node.js: $(node -v)"
echo "✓ npm: $(npm -v)"
echo "✓ Git: $(git -v)"
echo ""

echo "📁 Verificando estructura..."
[ -d "frontend" ] && echo "✓ Frontend encontrado" || echo "✗ Frontend NO encontrado"
[ -d "backend" ] && echo "✓ Backend encontrado" || echo "✗ Backend NO encontrado"
[ -d "tests" ] && echo "✓ Tests encontrado" || echo "✗ Tests NO encontrado"
echo ""

echo "📦 Verificando dependencias..."
cd backend && [ -d "node_modules" ] && echo "✓ Backend dependencias OK" || echo "✗ Backend dependencias faltantes"
cd ../frontend && [ -d "node_modules" ] && echo "✓ Frontend dependencias OK" || echo "✗ Frontend dependencias faltantes"
cd ..
echo ""

echo "✅ Verificación completada!"
EOF

chmod +x verify.sh
./verify.sh
```

---

## 🎯 PRIMER USO

### Paso a Paso para Usuario

1. **Abrir navegador**
   - Ir a `http://localhost:3000`

2. **Permitir Geolocalización**
   - Click en "📍 Mi ubicación"
   - Navegador pide permiso
   - Aceptar permiso

3. **Ver Ubicación Actual**
   - Campo "Desde dónde" se auto-completa
   - Muestra lugar más cercano

4. **Seleccionar Destino**
   - Escribir en "A dónde vas"
   - Ver sugerencias de lugares
   - Click en lugar deseado

5. **Buscar Ruta**
   - Click en "🔍 Buscar"
   - Ver resultados disponibles
   - Click en ruta para ver detalles

---

## 📚 COMANDOS ÚTILES

### Development

```bash
# Iniciar ambos servidores
npm run dev

# Backend solamente
npm run dev:backend

# Frontend solamente
npm run dev:frontend

# Ver logs del backend
npm run dev:backend 2>&1 | grep -i error
```

### Testing

```bash
# Ejecutar todos los tests
npm test

# Tests específicos
npm test -- geolocation

# Con cobertura
npm test -- --coverage

# Watch mode
npm test -- --watch
```

### Build

```bash
# Compilar todo
npm run build

# Frontend solamente
npm run build:frontend

# Backend solamente
npm run build:backend
```

### Linting (opcional)

```bash
# Si están configurados
npm run lint
npm run format
```

---

## 🚀 DEPLOYMENT

### A Vercel (Frontend)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deployar
cd frontend
vercel
```

### A Heroku (Backend)

```bash
# Instalar Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Crear app
heroku create mirutabaq-api

# Deploy
cd backend
git push heroku main
```

### Docker (Opcional)

```dockerfile
# Dockerfile para backend
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
```

```bash
# Build y run
docker build -t mirutabaq-backend .
docker run -p 3001:3001 mirutabaq-backend
```

---

## 📞 SOPORTE

Si encuentras problemas:

1. **Revisa los logs** en la terminal
2. **Verifica la sección de Solucionar Problemas** arriba
3. **Abre un issue** en GitHub
4. **Contacta** a: soporte@mirutabaq.app

---

## ✅ CHECKLIST DE INSTALACIÓN

- [ ] Node.js >= 16.0.0 instalado
- [ ] npm >= 8.0.0 instalado
- [ ] Repositorio clonado
- [ ] Backend dependencias instaladas
- [ ] Frontend dependencias instaladas
- [ ] Archivo .env configurado (backend)
- [ ] Archivo .env.local configurado (frontend)
- [ ] Backend ejecutándose en :3001
- [ ] Frontend ejecutándose en :3000
- [ ] Tests pasando (npm test)
- [ ] Navegador abriendo http://localhost:3000
- [ ] Geolocalización solicitando permisos
- [ ] Autocompletado funcionando

---

## 🎉 ¡LISTO!

Tu instalación de **MiRutaBAQ v2.0** está completa y funcionando.

**Próximos pasos:**
1. Prueba las mejoras de geolocalización
2. Lee `docs/USER_GUIDE.md` para usar la app
3. Lee `tests/QA_FINAL_REPORT.md` para ver las mejoras
4. Revisa `docs/ARCHITECTURE.md` para entender el sistema

**¡Bienvenido a MiRutaBAQ! 🚌**
