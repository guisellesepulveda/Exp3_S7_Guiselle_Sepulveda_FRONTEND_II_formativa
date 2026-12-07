import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand" onClick={close}>✈️ Agencia Viajes</NavLink>
        <button className="menu-btn" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end onClick={close}>Inicio</NavLink>
          <NavLink to="/destinos" onClick={close}>Destinos</NavLink>
        </nav>
      </div>
    </header>
  );
}
