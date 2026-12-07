import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </section>
  );
}
