import { flightsByDestination, hotelsByDestination } from './data.js';

// Falla si el destino no existe en la base mock (simula un error del servidor)
function lookup(table, destinationId) {
  if (!(destinationId in table)) {
    throw new Error(`Destino desconocido: "${destinationId}"`);
  }
  return table[destinationId];
}

export const rootValue = {
  flights: ({ destinationId }) =>
    lookup(flightsByDestination, destinationId).map((f) => ({
      ...f,
      disponible: f.asientosDisponibles > 0,
    })),
  hotels: ({ destinationId }) =>
    lookup(hotelsByDestination, destinationId).map((h) => ({
      ...h,
      disponible: h.habitacionesDisponibles > 0,
    })),
};
