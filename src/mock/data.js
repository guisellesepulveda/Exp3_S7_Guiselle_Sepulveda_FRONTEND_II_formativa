// Base de datos en memoria del "backend" GraphQL mock.
// Las claves coinciden con los `id` de public/api/destinations.json (REST).
export const flightsByDestination = {
  cancun: [
    { id: 'F-CUN-1', aerolinea: 'Aeroméxico', origen: 'Ciudad de México', salida: '2026-12-10T08:30', llegada: '2026-12-10T11:00', precio: 180, asientosDisponibles: 12 },
    { id: 'F-CUN-2', aerolinea: 'Volaris', origen: 'Bogotá', salida: '2026-12-12T14:00', llegada: '2026-12-12T17:30', precio: 260, asientosDisponibles: 0 },
    { id: 'F-CUN-3', aerolinea: 'Viva Aerobus', origen: 'Santiago', salida: '2026-12-15T22:15', llegada: '2026-12-16T09:40', precio: 520, asientosDisponibles: 4 },
  ],
  paris: [
    { id: 'F-PAR-1', aerolinea: 'Air France', origen: 'Santiago', salida: '2026-11-30T21:00', llegada: '2026-12-01T16:30', precio: 980, asientosDisponibles: 7 },
    { id: 'F-PAR-2', aerolinea: 'Iberia', origen: 'Buenos Aires', salida: '2026-12-05T19:45', llegada: '2026-12-06T14:10', precio: 870, asientosDisponibles: 21 },
  ],
  tokio: [
    { id: 'F-TYO-1', aerolinea: 'ANA', origen: 'Los Ángeles', salida: '2027-01-08T11:00', llegada: '2027-01-09T15:30', precio: 1150, asientosDisponibles: 3 },
    { id: 'F-TYO-2', aerolinea: 'Japan Airlines', origen: 'Ciudad de México', salida: '2027-01-10T01:00', llegada: '2027-01-11T06:00', precio: 1320, asientosDisponibles: 15 },
    { id: 'F-TYO-3', aerolinea: 'Delta', origen: 'Atlanta', salida: '2027-01-12T13:20', llegada: '2027-01-13T17:00', precio: 1240, asientosDisponibles: 0 },
  ],
  roma: [
    { id: 'F-ROM-1', aerolinea: 'ITA Airways', origen: 'Madrid', salida: '2026-12-20T07:10', llegada: '2026-12-20T09:55', precio: 140, asientosDisponibles: 30 },
    { id: 'F-ROM-2', aerolinea: 'LATAM', origen: 'Lima', salida: '2026-12-22T23:30', llegada: '2026-12-23T19:00', precio: 1010, asientosDisponibles: 9 },
  ],
  cusco: [
    { id: 'F-CUZ-1', aerolinea: 'LATAM', origen: 'Lima', salida: '2026-12-02T06:00', llegada: '2026-12-02T07:25', precio: 95, asientosDisponibles: 18 },
    { id: 'F-CUZ-2', aerolinea: 'Sky Airline', origen: 'Santiago', salida: '2026-12-04T10:30', llegada: '2026-12-04T14:50', precio: 310, asientosDisponibles: 6 },
  ],
  // reikiavik: sin vuelos a propósito (para probar el estado vacío)
  reikiavik: [],
};

export const hotelsByDestination = {
  cancun: [
    { id: 'H-CUN-1', nombre: 'Hotel Playa Azul', estrellas: 4, precioPorNoche: 120, desde: '2026-12-10', hasta: '2026-12-31', habitacionesDisponibles: 8 },
    { id: 'H-CUN-2', nombre: 'Resort Caribe All-Inclusive', estrellas: 5, precioPorNoche: 250, desde: '2026-12-15', hasta: '2027-01-05', habitacionesDisponibles: 2 },
  ],
  paris: [
    { id: 'H-PAR-1', nombre: 'Hôtel Montmartre', estrellas: 3, precioPorNoche: 140, desde: '2026-12-01', hasta: '2027-01-10', habitacionesDisponibles: 11 },
    { id: 'H-PAR-2', nombre: 'Le Grand Seine', estrellas: 5, precioPorNoche: 420, desde: '2026-12-01', hasta: '2026-12-28', habitacionesDisponibles: 0 },
  ],
  tokio: [
    { id: 'H-TYO-1', nombre: 'Shinjuku Capsule Inn', estrellas: 2, precioPorNoche: 45, desde: '2027-01-09', hasta: '2027-02-15', habitacionesDisponibles: 25 },
    { id: 'H-TYO-2', nombre: 'Tokyo Skyline Hotel', estrellas: 4, precioPorNoche: 190, desde: '2027-01-09', hasta: '2027-02-15', habitacionesDisponibles: 5 },
  ],
  roma: [
    { id: 'H-ROM-1', nombre: 'Albergo Colosseo', estrellas: 3, precioPorNoche: 110, desde: '2026-12-20', hasta: '2027-01-06', habitacionesDisponibles: 7 },
  ],
  cusco: [
    { id: 'H-CUZ-1', nombre: 'Casa Inca Boutique', estrellas: 4, precioPorNoche: 85, desde: '2026-12-02', hasta: '2027-03-01', habitacionesDisponibles: 6 },
    { id: 'H-CUZ-2', nombre: 'Hostal Plaza de Armas', estrellas: 2, precioPorNoche: 30, desde: '2026-12-02', hasta: '2027-03-01', habitacionesDisponibles: 14 },
  ],
  reikiavik: [
    { id: 'H-REK-1', nombre: 'Aurora Lodge', estrellas: 4, precioPorNoche: 210, desde: '2027-01-15', hasta: '2027-03-15', habitacionesDisponibles: 3 },
  ],
};
