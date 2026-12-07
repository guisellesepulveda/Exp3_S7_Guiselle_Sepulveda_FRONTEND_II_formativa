import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { getDestinationById } from '../services/restApi.js';
import { getFlights, getHotels } from '../services/graphqlApi.js';
import { money, date } from '../components/format.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import ResultList from '../components/ResultList.jsx';
import FlightCard from '../components/FlightCard.jsx';
import HotelCard from '../components/HotelCard.jsx';

function calcularNoches(desde, hasta) {
  if (!desde || !hasta) return 1;
  const inicio = new Date(desde);
  const fin = new Date(hasta);
  const diffDias = Math.round((fin - inicio) / (1000 * 60 * 60 * 24));
  return diffDias > 0 ? diffDias : 1;
}

export default function DestinationDetail() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'hoteles' ? 'hoteles' : 'vuelos';
  const fail = params.get('fail') === '1';

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);

  useEffect(() => {
    setSelectedFlight(null);
    setSelectedHotel(null);
  }, [id]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  // REST: información del destino
  const destino = useAsync((signal) => getDestinationById(id, signal), [id]);
  // GraphQL: vuelos y hoteles del destino seleccionado
  const flights = useAsync((signal) => getFlights(id, { fail, signal }), [id, fail]);
  const hotels = useAsync((signal) => getHotels(id, { fail, signal }), [id, fail]);

  const toggleFlight = (vuelo) => {
    setSelectedFlight((prev) => (prev?.id === vuelo.id ? null : vuelo));
  };

  const toggleHotel = (hotel) => {
    setSelectedHotel((prev) => (prev?.id === hotel.id ? null : hotel));
  };

  const nights = selectedHotel ? calcularNoches(selectedHotel.desde, selectedHotel.hasta) : 0;
  const flightTotal = selectedFlight ? selectedFlight.precio : 0;
  const hotelTotal = selectedHotel ? selectedHotel.precioPorNoche * nights : 0;
  const estimatedTotal = flightTotal + hotelTotal;

  return (
    <section>
      <Link to="/destinos">← Volver a destinos</Link>

      {destino.loading && <Loader text="Cargando destino (REST)..." />}
      {destino.error && <ErrorMessage error={destino.error} onRetry={destino.retry} />}
      {destino.data && (
        <header className="detail-head">
          <h1>{destino.data.emoji} {destino.data.nombre}, {destino.data.pais}</h1>
          <p>{destino.data.descripcion}</p>
          <h3>Actividades populares</h3>
          <ul className="chips">
            {destino.data.actividades.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </header>
      )}

      {!destino.error && (
        <>
          {(selectedFlight || selectedHotel) && (
            <aside className="trip-summary">
              <div className="trip-summary-head">
                <h3>🧳 Resumen del viaje</h3>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setSelectedFlight(null);
                    setSelectedHotel(null);
                  }}
                >
                  Limpiar selección
                </button>
              </div>

              <div className="trip-summary-items">
                <div className="summary-item">
                  <strong>Vuelo:</strong>{' '}
                  {selectedFlight ? (
                    <>
                      {selectedFlight.aerolinea} ({selectedFlight.origen}) —{' '}
                      <span className="summary-amount">{money(selectedFlight.precio)}</span>{' '}
                      <button type="button" className="btn-link" onClick={() => setSelectedFlight(null)}>
                        Quitar
                      </button>
                    </>
                  ) : (
                    <span className="muted">Sin vuelo seleccionado</span>
                  )}
                </div>

                <div className="summary-item">
                  <strong>Hotel:</strong>{' '}
                  {selectedHotel ? (
                    <>
                      {selectedHotel.nombre} ({nights} {nights === 1 ? 'noche' : 'noches'}, {date(selectedHotel.desde)} – {date(selectedHotel.hasta)}) —{' '}
                      <span className="summary-amount">{money(hotelTotal)}</span>{' '}
                      <button type="button" className="btn-link" onClick={() => setSelectedHotel(null)}>
                        Quitar
                      </button>
                    </>
                  ) : (
                    <span className="muted">Sin hotel seleccionado</span>
                  )}
                </div>
              </div>

              <p className="trip-total">
                Total estimado: <strong>{money(estimatedTotal)}</strong>
              </p>
            </aside>
          )}

          <div className="tabs">
            <button className={tab === 'vuelos' ? 'active' : ''} onClick={() => setParam('tab', '')}>Vuelos</button>
            <button className={tab === 'hoteles' ? 'active' : ''} onClick={() => setParam('tab', 'hoteles')}>Hoteles</button>
            <label className="fail">
              <input type="checkbox" checked={fail} onChange={(e) => setParam('fail', e.target.checked ? '1' : '')} />
              Simular error
            </label>
          </div>

          {tab === 'vuelos' ? (
            <ResultList
              query={flights}
              renderItem={(f) => (
                <FlightCard
                  key={f.id}
                  vuelo={f}
                  selected={selectedFlight?.id === f.id}
                  onSelect={toggleFlight}
                />
              )}
              loadingText="Consultando vuelos (GraphQL)..."
              emptyText="No hay vuelos disponibles para este destino."
            />
          ) : (
            <ResultList
              query={hotels}
              renderItem={(h) => (
                <HotelCard
                  key={h.id}
                  hotel={h}
                  selected={selectedHotel?.id === h.id}
                  onSelect={toggleHotel}
                />
              )}
              loadingText="Consultando hoteles (GraphQL)..."
              emptyText="No hay hoteles disponibles para este destino."
            />
          )}
        </>
      )}
    </section>
  );
}