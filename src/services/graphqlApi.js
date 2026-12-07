export const FLIGHTS_QUERY = `
  query Flights($destinationId: ID!) {
    flights(destinationId: $destinationId) {
      id aerolinea origen salida llegada precio asientosDisponibles disponible
    }
  }
`;

export const HOTELS_QUERY = `
  query Hotels($destinationId: ID!) {
    hotels(destinationId: $destinationId) {
      id nombre estrellas precioPorNoche desde hasta habitacionesDisponibles disponible
    }
  }
`;

export async function graphqlRequest(query, variables = {}, { fail = false, signal } = {}) {
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
  if (fail) {
    throw new Error('Error de red simulado en GraphQL');
  }

  const res = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`GraphQL HTTP ${res.status}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
  return json.data;
}

export const getFlights = (destinationId, opts) =>
  graphqlRequest(FLIGHTS_QUERY, { destinationId }, opts).then((d) => d.flights);

export const getHotels = (destinationId, opts) =>
  graphqlRequest(HOTELS_QUERY, { destinationId }, opts).then((d) => d.hotels);