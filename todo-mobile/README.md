# 📱 TODO Mobile App - React Native

Aplicación móvil desarrollada con React Native y Expo para gestionar tareas (TODOs). Parte del Ejercicio III.

## ✨ Características

- ✅ **Interfaz nativa**: Diseño adaptado para iOS y Android
- ✅ **CRUD completo**: Crear, leer, actualizar y eliminar tareas
- ✅ **Edición inline**: Formulario dinámico para crear/editar
- ✅ **Estados visuales**: Marcar tareas como completadas con animaciones
- ✅ **Pull to refresh**: Actualizar datos deslizando hacia abajo
- ✅ **Estadísticas**: Contador en tiempo real de tareas
- ✅ **Alertas nativas**: Confirmaciones para acciones críticas
- ✅ **Manejo de errores**: Mensajes informativos y recuperación automática
- ✅ **Offline-first**: Interfaz responsiva con estados de carga

## 🛠️ Tecnologías

- **React Native**: Framework principal
- **Expo SDK 54**: Plataforma de desarrollo
- **Axios**: Cliente HTTP para API
- **Expo Vector Icons**: Iconos nativos
- **React Hooks**: Gestión de estado moderno

## 🚀 Instalación y uso

### Prerequisitos
- Node.js >= 14.0.0
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app en tu móvil ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- Servidor de API ejecutándose (ver `../todo-server/`)

### Instalación

```bash
# Navegar al directorio
cd todo-mobile

# Instalar dependencias (ya instaladas)
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start
# o
expo start
```

Esto abrirá Expo Dev Tools en tu navegador con opciones para:

- **📱 Abrir en móvil**: Escanear QR con Expo Go
- **🤖 Android**: Ejecutar en emulador Android
- **📱 iOS**: Ejecutar en simulador iOS (solo macOS)
- **🌐 Web**: Ejecutar en navegador

### Comandos específicos

```bash
# Android
npm run android

# iOS (requiere macOS)
npm run ios

# Web
npm run web
```

## ⚙️ Configuración

### Conexión con la API

⚠️ **Importante para móviles**: La app se debe conectar a tu API usando la IP local de tu computadora, no `localhost`.

1. **Encontrar tu IP local**:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```

2. **Actualizar configuración**:
   Editar `src/config.js`:
   ```javascript
   API_BASE_URL: 'http://TU_IP_LOCAL:3000'
   // Ejemplo: 'http://192.168.1.100:3000'
   ```

3. **Asegurar conectividad**:
   - Móvil y computadora en la misma red WiFi
   - Firewall permite conexiones al puerto 3000
   - Servidor API ejecutándose

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── TodoItem.js       # Item individual de tarea
│   ├── TodoForm.js       # Formulario crear/editar
│   └── StatsCard.js      # Tarjeta de estadísticas
├── services/
│   └── api.js           # Cliente HTTP y servicios
└── config.js            # Configuración de la app
App.js                   # Componente principal
app.json                 # Configuración de Expo
```

## 🎨 Componentes

### TodoItem
- **Props**: `todo`, `onToggleComplete`, `onEdit`, `onDelete`
- **Funciones**: Mostrar tarea, checkbox, botones de acción
- **Estados**: Completada, pendiente, cargando

### TodoForm
- **Props**: `onSubmit`, `initialData`, `onCancel`
- **Modos**: Crear nueva tarea / Editar existente
- **Validación**: Título requerido, descripción opcional

### StatsCard
- **Props**: `todos`
- **Métricas**: Total, pendientes, completadas
- **Iconos**: Visualización clara con colores

## 📱 Funcionalidades móviles

### Gestos nativos
- **Pull to refresh**: Actualizar lista de tareas
- **Touch**: Seleccionar checkbox, botones de acción
- **Scroll**: Lista infinita de tareas

### Alertas nativas
- **Confirmación**: Eliminar tarea
- **Éxito**: Tarea creada/actualizada
- **Error**: Problemas de conexión o servidor

### Estados de la aplicación
- **Cargando**: Spinner mientras obtiene datos
- **Error**: Mensaje con opción de reintentar
- **Vacío**: Estado cuando no hay tareas
- **Lista**: Vista principal con todas las tareas

## 🔗 Integración con API

La aplicación consume los mismos endpoints que la web:

- `GET /todos` - Obtener todas las tareas
- `POST /todos` - Crear nueva tarea  
- `PUT /todos/:id` - Actualizar tarea
- `DELETE /todos/:id` - Eliminar tarea

### Manejo de errores de red

- **Timeout**: 15 segundos (configurable)
- **Reconexión**: Automática en pull-to-refresh
- **Fallback**: Mensajes informativos para el usuario
- **Offline**: La interfaz sigue siendo funcional

## 📦 Build y Deploy

### Desarrollo
```bash
expo start --tunnel  # Para probar en red externa
```

### Build para tiendas
```bash
# Android APK
expo build:android

# iOS (requiere certificados)
expo build:ios
```

### Expo Application Services (EAS)
```bash
# Instalar EAS CLI
npm install -g eas-cli

# Configurar
eas build:configure

# Build
eas build --platform android
```

## 🔧 Troubleshooting

### Error: "Cannot connect to server"
1. Verificar que el servidor API esté ejecutándose
2. Usar IP local, no localhost
3. Asegurar misma red WiFi
4. Verificar firewall

### App no carga en Expo Go
1. Verificar que Expo CLI esté actualizado
2. Reiniciar servidor de desarrollo: `r` en terminal
3. Limpiar cache: `expo start -c`

### Problemas de rendimiento
1. Verificar versión de Expo Go
2. Cerrar otras apps pesadas
3. Usar modo desarrollador en móvil

## 📝 Próximas mejoras

- [ ] Persistencia local con AsyncStorage
- [ ] Sincronización offline
- [ ] Notificaciones push
- [ ] Configuración de idiomas
- [ ] Temas claro/oscuro
- [ ] Compartir tareas
- [ ] Backup en la nube

## 🤝 Desarrollo

### Testing
```bash
# Probar en diferentes dispositivos
expo start --android --ios --web
```

### Debug
```bash
# Logs detallados
expo start --dev-client
```

Aplicación lista para probar en móviles reales con Expo Go! 📱✨