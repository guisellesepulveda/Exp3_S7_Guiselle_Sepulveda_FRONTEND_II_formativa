import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

function renderApp(path = '/') {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );
}

describe('App (rutas y layout)', () => {
    test('la ruta / muestra Home dentro del Layout (Navbar + Footer)', () => {
        renderApp('/');

        expect(screen.getByRole('heading', { name: /Planifica tu próximo viaje/i })).toBeInTheDocument();
        expect(screen.getByText(/✈️ Agencia Viajes/i)).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    test('el botón "Explorar destinos" navega a la lista cargada desde MSW', async () => {
        renderApp('/');

        fireEvent.click(screen.getByRole('link', { name: /Explorar destinos/i }));

        expect(screen.getByRole('heading', { name: 'Destinos' })).toBeInTheDocument();
        expect(await screen.findByText(/Cancún/i)).toBeInTheDocument();
    });

    test('una ruta desconocida muestra la página 404', () => {
        renderApp('/no-existe');

        expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
        fireEvent.click(screen.getByRole('link', { name: /Volver al inicio/i }));
        expect(screen.getByRole('heading', { name: /Planifica tu próximo viaje/i })).toBeInTheDocument();
    });

    test('el botón de menú abre y cierra la navegación', () => {
        renderApp('/');

        const menu = screen.getByRole('button', { name: /menú/i });
        expect(menu).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(menu);
        expect(menu).toHaveAttribute('aria-expanded', 'true');

        // Al hacer clic en un enlace el menú se cierra
        fireEvent.click(screen.getByRole('link', { name: 'Inicio' }));
        expect(menu).toHaveAttribute('aria-expanded', 'false');
    });
});
