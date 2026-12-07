import Availability from './Availability.jsx';
import { money, dateTime } from './format.js';

export default function FlightCard({ vuelo, selected = false, onSelect }) {
  return (
    <article className={`card ${selected ? 'card-selected' : ''}`}>
      <h4>✈️ {vuelo.aerolinea}</h4>
      <p>Desde: <strong>{vuelo.origen}</strong></p>
      <p>Salida: {dateTime(vuelo.salida)}</p>
      <p>Llegada: {dateTime(vuelo.llegada)}</p>
      <p className="price">{money(vuelo.precio)}</p>
      <Availability ok={vuelo.disponible} text={`${vuelo.asientosDisponibles} asientos`} />
      {onSelect && (
        <div className="card-actions">
          <button
            type="button"
            className={selected ? 'btn-selected' : ''}
            disabled={!vuelo.disponible}
            onClick={() => onSelect(vuelo)}
          >
            {selected ? 'Seleccionado ✓' : vuelo.disponible ? 'Seleccionar vuelo' : 'Sin asientos'}
          </button>
        </div>
      )}
    </article>
  );
}