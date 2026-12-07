import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mock/server';
import DestinationDetail from '../pages/DestinationDetail';

// Las respuestas REST (/api/destinations/:id) y GraphQL (/graphql) vienen de los
// handlers de MSW definidos en src/mock/handlers.js.

function renderDetail(path = '/destinos/paris') {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/destinos/:id" element={<DestinationDetail />} />
            </Routes>
        </MemoryRouter>
    );
}

describe('DestinationDetail (REST + GraphQL con MSW)', () => {
    test('renderiza la información del destino y las actividades populares', async () => {
        renderDetail();

        expect(screen.getByText(/← Volver a destinos/i)).toBeInTheDocument();
        expect(screen.getByText(/Cargando destino \(REST\)/i)).toBeInTheDocument();

        expect(await screen.findByRole('heading', { name: /París, Francia/i })).toBeInTheDocument();
        expect(screen.getByText(/Torre Eiffel/i)).toBeInTheDocument();
        expect(screen.getByText(/Museo del Louvre/i)).toBeInTheDocument();
    });

    test('muestra los vuelos obtenidos por GraphQL en la pestaña por defecto', async () => {
        renderDetail();

        expect(await screen.findByText(/Air France/i)).toBeInTheDocument();
        expect(screen.getByText(/Iberia/i)).toBeInTheDocument();
    });

    test('permite seleccionar un vuelo y un hotel, ver el Resumen del viaje y limpiarlo', async () => {
        renderDetail();

        // Seleccionar vuelo
        const botonesVuelo = await screen.findAllByRole('button', { name: /seleccionar vuelo/i });
        fireEvent.click(botonesVuelo[0]);

        const resumen = await screen.findByText(/🧳 Resumen del viaje/i);
        expect(resumen).toBeInTheDocument();
        expect(screen.getByText(/Sin hotel seleccionado/i)).toBeInTheDocument();

        // Cambiar a la pestaña de hoteles y seleccionar uno
        fireEvent.click(screen.getByRole('button', { name: 'Hoteles' }));
        const botonesHotel = await screen.findAllByRole('button', { name: /seleccionar hotel/i });
        fireEvent.click(botonesHotel[0]);

        expect(screen.getAllByText(/Hôtel Montmartre/i).length).toBeGreaterThanOrEqual(2);
        expect(screen.getByText(/40 noches/i)).toBeInTheDocument();
        expect(screen.getByText(/Total estimado/i)).toBeInTheDocument();

        // Volver a hacer clic en el hotel seleccionado lo deselecciona (toggle)
        fireEvent.click(screen.getByRole('button', { name: /seleccionado ✓/i }));
        expect(screen.getByText(/Sin hotel seleccionado/i)).toBeInTheDocument();

        // Limpiar toda la selección
        fireEvent.click(screen.getByRole('button', { name: /limpiar selección/i }));
        await waitFor(() => {
            expect(screen.queryByText(/🧳 Resumen del viaje/i)).not.toBeInTheDocument();
        });
    });

    test('el botón "Quitar" elimina el vuelo y el hotel del resumen', async () => {
        renderDetail('/destinos/paris?tab=hoteles');

        const botonesHotel = await screen.findAllByRole('button', { name: /seleccionar hotel/i });
        fireEvent.click(botonesHotel[0]);

        fireEvent.click(screen.getByRole('button', { name: 'Vuelos' }));
        const botonesVuelo = await screen.findAllByRole('button', { name: /seleccionar vuelo/i });
        fireEvent.click(botonesVuelo[0]);

        const resumen = screen.getByRole('complementary');
        const quitar = within(resumen).getAllByRole('button', { name: /quitar/i });
        expect(quitar).toHaveLength(2);

        fireEvent.click(quitar[0]); // quita el vuelo
        expect(within(resumen).getByText(/Sin vuelo seleccionado/i)).toBeInTheDocument();

        fireEvent.click(within(resumen).getByRole('button', { name: /quitar/i })); // quita el hotel
        await waitFor(() => {
            expect(screen.queryByText(/🧳 Resumen del viaje/i)).not.toBeInTheDocument();
        });
    });

    test('muestra el estado vacío cuando el destino no tiene vuelos', async () => {
        server.use(
            http.get('/api/destinations/:id', () =>
                HttpResponse.json({
                    id: 'reikiavik',
                    emoji: '🌌',
                    nombre: 'Reikiavik',
                    pais: 'Islandia',
                    descripcion: 'Auroras boreales',
                    actividades: [],
                })
            )
        );

        renderDetail('/destinos/reikiavik');

        expect(
            await screen.findByText(/No hay vuelos disponibles para este destino/i)
        ).toBeInTheDocument();
    });

    test('muestra el error REST cuando el destino no existe (404 del mock)', async () => {
        renderDetail('/destinos/atlantis');

        expect(await screen.findByText(/El destino "atlantis" no existe/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /reintentar/i })).toBeInTheDocument();
    });

    test('muestra un error cuando el servidor REST responde 500 y permite reintentar', async () => {
        server.use(
            http.get(
                '/api/destinations/:id',
                () => HttpResponse.json({ message: 'Error al cargar destino' }, { status: 500 }),
                { once: true }
            )
        );

        renderDetail();

        expect(await screen.findByText(/Error al cargar destino/i)).toBeInTheDocument();

        // El siguiente intento usa el handler normal de MSW
        fireEvent.click(screen.getByRole('button', { name: /reintentar/i }));
        expect(await screen.findByRole('heading', { name: /París, Francia/i })).toBeInTheDocument();
    });

    test('muestra el error GraphQL cuando el servidor devuelve errors', async () => {
        server.use(
            http.post('/graphql', () =>
                HttpResponse.json({ errors: [{ message: 'Servicio de vuelos caído' }] })
            )
        );

        renderDetail();

        expect(await screen.findByText(/Servicio de vuelos caído/i)).toBeInTheDocument();
    });

    test('el checkbox "Simular error" provoca un error de red en GraphQL', async () => {
        renderDetail();
        await screen.findByText(/Air France/i);

        fireEvent.click(screen.getByLabelText(/simular error/i));

        expect(
            await screen.findByText(/Error de red simulado en GraphQL/i)
        ).toBeInTheDocument();
        expect(screen.getByLabelText(/simular error/i)).toBeChecked();

        fireEvent.click(screen.getByLabelText(/simular error/i));
        expect(await screen.findByText(/Air France/i)).toBeInTheDocument();
    });
});
