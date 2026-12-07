import Availability from './Availability.jsx';
import { money, date } from './format.js';

export default function HotelCard({ hotel, selected = false, onSelect }) {
  return (
    <article className={`card ${selected ? 'card-selected' : ''}`}>
      <h4>🏨 {hotel.nombre}</h4>
      <p>{'⭐'.repeat(hotel.estrellas)}</p>
      <p>Disponible: {date(hotel.desde)} – {date(hotel.hasta)}</p>
      <p className="price">{money(hotel.precioPorNoche)} / noche</p>
      <Availability ok={hotel.disponible} text={`${hotel.habitacionesDisponibles} habitaciones`} />
      {onSelect && (
        <div className="card-actions">
          <button
            type="button"
            className={selected ? 'btn-selected' : ''}
            disabled={!hotel.disponible}
            onClick={() => onSelect(hotel)}
          >
            {selected ? 'Seleccionado ✓' : hotel.disponible ? 'Seleccionar hotel' : 'Sin habitaciones'}
          </button>
        </div>
      )}
    </article>
  );
}