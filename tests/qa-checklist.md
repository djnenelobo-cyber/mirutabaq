# MiRutaBAQ - QA Testing Checklist

## 🎯 Objetivos de Testing

Como usuario de Barranquilla, necesito encontrar fácilmente mis rutas de transporte público.

---

## 📱 1. PRUEBAS DE INTERFAZ DE USUARIO

### 1.1 Pantalla Principal
- [ ] El logo y título se cargan correctamente
- [ ] El fondo tiene contraste suficiente con el texto
- [ ] Los campos de entrada son visibles y accesibles
- [ ] Los placeholders son claros y representativos
- [ ] El botón de búsqueda es prominente
- [ ] La navegación superior es visible en todos los dispositivos

### 1.2 Formulario de Búsqueda
- [ ] Los campos "Origen" y "Destino" son editables
- [ ] Se pueden escribir direcciones de Barranquilla
- [ ] Muestra autocompletado de lugares populares
- [ ] Valida que ambos campos estén llenos antes de buscar
- [ ] El botón de búsqueda está habilitado/deshabilitado correctamente
- [ ] Muestra un estado de carga mientras busca

### 1.3 Resultados de Rutas
- [ ] Las rutas se muestran en una lista clara
- [ ] Cada ruta muestra: número, duración, paradas, tarifa
- [ ] La información es legible en dispositivos móviles
- [ ] Se puede seleccionar una ruta para ver detalles
- [ ] Las tarjetas de ruta tienen buena jerarquía visual
- [ ] Muestra el horario de próxima salida

### 1.4 Mapa
- [ ] El mapa se carga sin errores
- [ ] Muestra la ruta seleccionada correctamente
- [ ] El mapa es responsive en todos los tamaños
- [ ] Los marcadores son claros
- [ ] Se puede hacer zoom y paneo

---

## 🔘 2. PRUEBAS DE FUNCIONALIDAD

### 2.1 Búsqueda de Rutas
- [ ] Búsqueda desde "Centro Histórico" a "Centro Comercial" funciona
- [ ] La búsqueda es rápida (< 2 segundos)
- [ ] Si no hay rutas, muestra mensaje claro
- [ ] Muestra al menos 3 opciones cuando hay resultados
- [ ] Los campos se pueden limpiar fácilmente
- [ ] Se pueden hacer búsquedas sucesivas sin refrescar

### 2.2 Navegación
- [ ] El menú superior funciona en todos los dispositivos
- [ ] Los enlaces no están rotos
- [ ] Se puede volver a "Inicio" desde cualquier pantalla
- [ ] El flujo de navegación es intuitivo
- [ ] No hay ciclos de navegación confusos

### 2.3 Validaciones
- [ ] Muestra error si intenta buscar sin origen
- [ ] Muestra error si intenta buscar sin destino
- [ ] Los mensajes de error son claros en español
- [ ] Se pueden corregir errores fácilmente

---

## 📱 3. PRUEBAS DE EXPERIENCIA MÓVIL

### 3.1 Responsividad
- [ ] La app funciona en teléfonos pequeños (375px)
- [ ] La app funciona en teléfonos medianos (415px)
- [ ] La app funciona en teléfonos grandes (600px+)
- [ ] Los textos son legibles sin zoom
- [ ] Los botones son clickeables en móvil (mínimo 44x44px)
- [ ] No hay overflow horizontal
- [ ] Los formularios se adaptan bien al teclado

### 3.2 Rendimiento Móvil
- [ ] La app se carga rápido en 4G (< 3s)
- [ ] No hay lag en las transiciones
- [ ] Las imágenes se cargan progresivamente
- [ ] El consumo de batería es razonable
- [ ] La app no se congela durante búsquedas

### 3.3 Orientación
- [ ] Funciona en modo retrato (vertical)
- [ ] Funciona en modo paisaje (horizontal)
- [ ] El contenido no se pierde al rotar
- [ ] Los inputs se posicionan correctamente

---

## ⚡ 4. PRUEBAS DE RENDIMIENTO

### 4.1 Velocidad
- [ ] Página inicial carga en < 2 segundos
- [ ] Búsqueda de rutas completa en < 2 segundos
- [ ] Las transiciones son suaves
- [ ] No hay pausas durante la interacción
- [ ] Los mapas se cargan sin lag

### 4.2 Optimización
- [ ] Tamaño del bundle es < 500KB
- [ ] Las imágenes están optimizadas
- [ ] El código no tiene console errors
- [ ] El código no tiene console warnings innecesarias
- [ ] Usa lazy loading donde es apropiado

### 4.3 Memoria
- [ ] La app no pierde rendimiento después de muchas búsquedas
- [ ] No hay memory leaks visibles
- [ ] Las búsquedas antiguas se limpian

---

## 🎨 5. PRUEBAS DE ACCESIBILIDAD

### 5.1 Contraste
- [ ] El texto tiene suficiente contraste con el fondo
- [ ] Los botones son distinguibles
- [ ] Los enlaces están subrayados o diferenciados
- [ ] Las rutas focalizadas son visibles

### 5.2 Navegación por Teclado
- [ ] Se puede navegar usando TAB
- [ ] Se puede activar botones con ENTER
- [ ] Se puede enviar formularios con ENTER
- [ ] El orden de tabulación es lógico
- [ ] Hay un focus visible claro

### 5.3 Lectores de Pantalla
- [ ] Los botones tienen labels descriptivos
- [ ] Los inputs tienen labels asociados
- [ ] Las imágenes tienen alt text
- [ ] Los títulos están estructurados correctamente
- [ ] Los roles ARIA están correctos

---

## 🌐 6. PRUEBAS DE COMPATIBILIDAD

### 6.1 Navegadores
- [ ] Chrome/Chromium (últimas 2 versiones)
- [ ] Firefox (últimas 2 versiones)
- [ ] Safari (últimas 2 versiones)
- [ ] Edge (últimas 2 versiones)
- [ ] Navegadores móviles por defecto

### 6.2 Conexiones
- [ ] Funciona en WiFi 5GHz
- [ ] Funciona en 4G/LTE
- [ ] Funciona en 3G (conexión lenta)
- [ ] Maneja desconexiones correctamente
- [ ] Hay retry automático en fallos

---

## ⚠️ 7. PRUEBAS DE ERRORES

### 7.1 Manejo de Errores
- [ ] Si el API falla, muestra un mensaje amable
- [ ] Se puede reintentar desde el error
- [ ] Los errores no rompen la UI
- [ ] Los errores están en español claro

### 7.2 Casos Edge
- [ ] ¿Qué pasa si no hay lugares en la búsqueda?
- [ ] ¿Qué pasa si hay demasiados resultados?
- [ ] ¿Qué pasa si la ubicación es muy cerca?
- [ ] ¿Qué pasa si la ubicación es muy lejos?

---

## 📊 8. MÉTRICAS DE ÉXITO

### Adopción
- [ ] Formulario es completable por usuario novato en < 30s
- [ ] Usuario encuentra una ruta en primer intento
- [ ] No hay ambigüedad en los textos
- [ ] Las acciones principales están a 2 clicks máximo

### Satisfacción
- [ ] Sistema de ratings o feedback implementado
- [ ] Información clara sobre tarifa
- [ ] Horarios actualizados
- [ ] Paradas correctamente geolocalizadas

---

## 🐛 Bugs Encontrados

| # | Descripción | Severidad | Estado |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |

---

## ✅ Resultado Final

- **Pruebas Totales:** -
- **Pasadas:** -
- **Fallidas:** -
- **% Cobertura:** -
- **Recomendación:** ⏳ En espera de pruebas
