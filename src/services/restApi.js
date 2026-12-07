async function requestJson(url, signal) {
  const res = await fetch(url, { signal });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `REST ${res.status}: error al consultar ${url}`);
  }
  return data;
}

// GET /api/destinations (opcionalmente ?pais=...)
export function getDestinations(signal, pais = '') {
  const query = pais ? `?pais=${encodeURIComponent(pais)}` : '';
  return requestJson(`/api/destinations${query}`, signal);
}

// GET /api/destinations/:id
export function getDestinationById(id, signal) {
  return requestJson(`/api/destinations/${encodeURIComponent(id)}`, signal);
}