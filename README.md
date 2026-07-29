# Sistema Backend de Turnos y Reservas — API (Routers, Controllers y Managers)

API REST con Express organizada en tres capas: routers (definen endpoints), controllers (manejan `req`/`res` y llaman a los managers) y managers (lógica de datos con persistencia en JSON). Los endpoints y su comportamiento externo son los mismos que en la entrega anterior.

## Instalación

\`\`\`bash
git clone <url-del-repo>
cd <carpeta-del-repo>
npm install
\`\`\`

Crear un archivo `.env` en la raíz (basado en `.env.example`):

\`\`\`
PORT=8080
NODE_ENV=development
\`\`\`

## Ejecución

\`\`\`bash
npm start
\`\`\`

## Estructura

\`\`\`
src/
  config/env.config.js
  controllers/
    services.controller.js
    bookings.controller.js
  managers/
    ServiceManager.js
    BookingManager.js
  routes/
    services.router.js
    bookings.router.js
  data/
    services.json
    bookings.json
  app.js
  server.js
\`\`\`

## Recurso `services`

`{ id, name, description, duration, price, category, available }`

| Método | Ruta                | Descripción                        |
|--------|---------------------|-------------------------------------|
| GET    | /api/services       | Lista todos los servicios           |
| GET    | /api/services/:sid  | Devuelve un servicio por id         |
| POST   | /api/services       | Crea un servicio (201 / 400)        |
| PUT    | /api/services/:sid  | Actualiza un servicio (200 / 404)   |
| DELETE | /api/services/:sid  | Elimina un servicio (200 / 404)     |

## Recurso `bookings`

`{ id, clientName, clientEmail, date, time, status, services: [{ service, quantity }] }`

| Método | Ruta                              | Descripción                                             |
|--------|------------------------------------|-----------------------------------------------------------|
| POST   | /api/bookings                     | Crea una reserva (puede iniciar con `services` vacío)      |
| GET    | /api/bookings/:bid                | Devuelve una reserva por id                                |
| POST   | /api/bookings/:bid/services/:sid  | Agrega un servicio a la reserva (suma `quantity` si repite) |