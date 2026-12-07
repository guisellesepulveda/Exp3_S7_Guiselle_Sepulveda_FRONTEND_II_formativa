import { Link } from 'react-router-dom';

export default function DestinationCard({ destino }) {
  return (
    <article className="card">
      <div className="card-emoji">{destino.emoji}</div>
      <h3>{destino.nombre}</h3>
      <p className="muted">{destino.pais}</p>
      <p>{destino.descripcion}</p>
      <Link className="btn" to={`/destinos/${destino.id}`}>Ver vuelos y hoteles</Link>
    </article>
  );
}
