import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mock/server';
import Destinations from '../pages/Destinations';

function renderDestinations(path = '/destinos') {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/destinos" element={<Destinations />} />
            </Routes>
        </MemoryRouter>
    );
}

describe('Destinations (REST con MSW)', () => {
    test('muestra el loader y luego la lista de destinos del mock', async () => {
        renderDestinations();

        expect(screen.getByText(/Cargando destinos \(REST\)/i)).toBeInTheDocument();
        expect(await screen.findByText(/Cancún/i)).toBeInTheDocument();
        expect(screen.getByText(/París/i)).toBeInTheDocument();
        expect(screen.queryByText(/Cargando destinos/i)).not.toBeInTheDocument();
    });

    test('filtra los destinos por país con el selector', async () => {
        renderDestinations();
        await screen.findByText(/Cancún/i);

        fireEvent.change(screen.getByRole('combobox'), { target: { value: 'Francia' } });

        expect(screen.getByText(/París/i)).toBeInTheDocument();
        expect(screen.queryByText(/Cancún/i)).not.toBeInTheDocument();

        // Volver a "Todos"
        fireEvent.change(screen.getByRole('combobox'), { target: { value: '' } });
        expect(screen.getByText(/Cancún/i)).toBeInTheDocument();
    });

    test('muestra el estado vacío cuando el filtro de la URL no coincide con ningún destino', async () => {
        renderDestinations('/destinos?pais=Narnia');

        expect(await screen.findByText(/No hay destinos para ese filtro/i)).toBeInTheDocument();
    });

    test('muestra un error y permite reintentar la carga', async () => {
        server.use(
            http.get(
                '/api/destinations',
                () => HttpResponse.json({ message: 'Servidor no disponible' }, { status: 500 }),
                { once: true }
            )
        );

        renderDestinations();

        expect(await screen.findByRole('alert')).toHaveTextContent(/Servidor no disponible/i);

        fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
        expect(await screen.findByText(/Cancún/i)).toBeInTheDocument();
    });
});
