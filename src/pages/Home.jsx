import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <h1>Planifica tu próximo viaje</h1>
      <p>Explora destinos y compara vuelos y hoteles en un solo lugar.</p>
      <Link className="btn" to="/destinos">Explorar destinos</Link>
    </section>
  );
}
