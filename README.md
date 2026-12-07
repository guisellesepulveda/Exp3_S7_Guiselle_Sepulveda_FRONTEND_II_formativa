# Integrando nuestro frontend con backend — Agencia de Viajes

Guiselle Sepulveda - Duoc UC. App en **React** para explorar destinos, vuelos y hoteles.

- **REST mock**: lista de destinos (país, descripción, actividades populares).
- **GraphQL mock**: vuelos y hoteles de cada destino (precios, fechas, disponibilidad).
- **React Router** (`HashRouter`) para la navegación.
- Estado con `useState` + `useEffect`.
- **AbortController**: `useAsync` cancela la petición en curso al cambiar de destino o salir de la vista (`fetch` en REST, y la consulta GraphQL mock).

**Demo publicada:** `https://<usuario>.github.io/<repositorio>/` (completar al publicar)

## Cómo funcionan los "backends" mock
GitHub Pages solo sirve archivos estáticos, así que no hay servidor real:

| API | Implementación | Archivos |
|-----|----------------|----------|
| REST | JSON estático servido por HTTP y consumido con `fetch` (`GET api/destinations.json`) | `public/api/destinations.json`, `src/services/restApi.js` |
| GraphQL | `graphql-js` ejecuta un schema real en el navegador; `graphqlRequest(query, variables)` imita un `POST /graphql` con 600 ms de latencia | `src/mock/*`, `src/services/graphqlApi.js` |

Los `id` de los destinos (`cancun`, `paris`, `tokio`, `roma`, `cusco`, `reikiavik`) son los mismos en REST y GraphQL; así el destino elegido recupera sus vuelos y hoteles.

Ejemplo de query:
```graphql
query Flights($destinationId: ID!) {
  flights(destinationId: $destinationId) {
    id aerolinea origen salida llegada precio asientosDisponibles disponible
  }
}
```
`hotels(destinationId)` devuelve `id nombre estrellas precioPorNoche desde hasta habitacionesDisponibles disponible`.

## Rutas
| Ruta | Vista |
|------|-------|
| `#/` | Inicio |
| `#/destinos` | Lista de destinos (REST), filtro por país `?pais=Francia` |
| `#/destinos/:id` | Detalle + vuelos/hoteles (GraphQL), pestaña `?tab=hoteles` |
| `#/cualquier-otra` | 404 |

Se usa `HashRouter` para que recargar o entrar directo a una ruta funcione en GitHub Pages.

## Estructura
```
src/
  components/  Layout, Navbar, tarjetas, Loader, ErrorMessage, EmptyState, ResultList
  hooks/       useAsync (data / loading / error / retry)
  mock/        schema, resolvers y datos de GraphQL
  pages/       Home, Destinations, DestinationDetail, NotFound
  services/    restApi.js, graphqlApi.js (acceso a datos, separado de la UI)
public/api/    destinations.json (REST mock)
```

## Ejecutar
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve dist/
```

## Uso
1. Entra a **Destinos** y filtra por país si quieres.
2. Pulsa **Ver vuelos y hoteles** en una tarjeta.
3. Cambia entre pestañas **Vuelos** / **Hoteles**.
4. Marca **Simular error** para ver el manejo de errores (botón *Reintentar*). Reikiavik no tiene vuelos (estado vacío); `#/destinos/xyz` muestra error de destino inexistente.

## Calidad y Pruebas Automatizadas

El proyecto incluye pruebas unitarias e integradas (**Jest**, **React Testing Library** y **MSW**) y pruebas End-to-End (**Cypress**) para validar los flujos principales de la aplicación.

### Pruebas Unitarias e Integradas (Jest + RTL + MSW)
- Ejecutar pruebas:
  ```bash
  npm test


