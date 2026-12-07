import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mock/server';
import Home from '../pages/Home';
import Destinations from '../pages/Destinations';
import { useAsync } from '../hooks/useAsync';

function HookProbe({ fn, deps = [] }) {
    const { data, loading, error, retry } = useAsync(fn, deps);

    return (
        <div>
            {loading && <span>Cargando hook...</span>}
            {error && <span>Error hook: {error.message}</span>}
            {data && <span>Dato hook: {data}</span>}
            <button type="button" onClick={retry}>
                Reintentar hook
            </button>
        </div>
    );
}

describe('Home, Destinations y useAsync', () => {
    test('Home muestra el título principal y el enlace a destinos', () => {
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { name: /planifica tu próximo viaje/i })).toBeInTheDocument();
        const link = screen.getByRole('link', { name: /explorar destinos/i });
        expect(link).toHaveAttribute('href', '/destinos');
    });

    test('Destinations carga destinos con MSW y filtra por país', async () => {
        render(
            <MemoryRouter>
                <Destinations />
            </MemoryRouter>
        );

        expect(screen.getByText(/cargando destinos \(rest\)\.\.\./i)).toBeInTheDocument();
        expect(await screen.findByText(/parís/i)).toBeInTheDocument();
        expect(screen.getByText(/cusco/i)).toBeInTheDocument();

        const select = screen.getByLabelText(/país:/i);
        fireEvent.change(select, { target: { value: 'Francia' } });

        expect(screen.getByText(/parís/i)).toBeInTheDocument();
        expect(screen.queryByText(/cusco/i)).not.toBeInTheDocument();
    });

    test('Destinations muestra mensaje vacío cuando no hay destinos disponibles', async () => {
        server.use(
            http.get('/api/destinations', () => HttpResponse.json([]))
        );

        render(
            <MemoryRouter>
                <Destinations />
            </MemoryRouter>
        );

        expect(await screen.findByText(/no hay destinos para ese filtro\./i)).toBeInTheDocument();
    });

    test('useAsync resuelve datos y permite reintentar tras un error', async () => {
        let intentos = 0;
        const tarea = () => {
            intentos += 1;
            if (intentos === 1) {
                return Promise.reject(new Error('Fallo inicial'));
            }

            return Promise.resolve('OK en reintento');
        };

        render(<HookProbe fn={tarea} />);

        expect(await screen.findByText(/error hook: fallo inicial/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /reintentar hook/i }));

        await waitFor(() => {
            expect(screen.getByText(/dato hook: ok en reintento/i)).toBeInTheDocument();
        });
    });
});