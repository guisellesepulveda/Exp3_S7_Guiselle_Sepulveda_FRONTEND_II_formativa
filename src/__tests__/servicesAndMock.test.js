import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mock/server';
import { getDestinations, getDestinationById } from '../services/restApi';
import { getFlights, getHotels, graphqlRequest, FLIGHTS_QUERY } from '../services/graphqlApi';
import DestinationCard from '../components/DestinationCard';
import EmptyState from '../components/EmptyState';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

describe('restApi service (MSW)', () => {
    test('getDestinations devuelve todos los destinos del mock', async () => {
        const result = await getDestinations();

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result.map((d) => d.id)).toEqual(expect.arrayContaining(['paris', 'cusco']));
    });

    test('getDestinations filtra por país usando ?pais=', async () => {
        const result = await getDestinations(undefined, 'Francia');

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe('paris');
    });

    test('getDestinations envía el parámetro pais codificado', async () => {
        let urlRecibida;
        server.use(
            http.get('/api/destinations', ({ request }) => {
                urlRecibida = new URL(request.url);
                return HttpResponse.json([]);
            })
        );

        await getDestinations(undefined, 'Perú');

        expect(urlRecibida.search).toBe('?pais=Per%C3%BA');
        expect(urlRecibida.searchParams.get('pais')).toBe('Perú');
    });

    test('getDestinationById devuelve el destino solicitado', async () => {
        const result = await getDestinationById('paris');

        expect(result).toMatchObject({ id: 'paris', nombre: 'París', pais: 'Francia' });
    });

    test('lanza el mensaje del servidor cuando el destino no existe (404)', async () => {
        await expect(getDestinationById('inexistente')).rejects.toThrow(
            'El destino "inexistente" no existe'
        );
    });

    test('lanza un error por defecto cuando la respuesta no es ok y no trae message', async () => {
        server.use(http.get('/api/destinations', () => new HttpResponse(null, { status: 500 })));

        await expect(getDestinations()).rejects.toThrow(
            'REST 500: error al consultar /api/destinations'
        );
    });
});

describe('graphqlApi service (MSW)', () => {
    test('getFlights devuelve los vuelos del destino con el campo disponible calculado', async () => {
        const vuelos = await getFlights('cancun');

        expect(vuelos).toHaveLength(3);
        expect(vuelos.find((v) => v.id === 'F-CUN-1').disponible).toBe(true);
        expect(vuelos.find((v) => v.id === 'F-CUN-2').disponible).toBe(false);
    });

    test('getHotels devuelve los hoteles del destino', async () => {
        const hoteles = await getHotels('paris');

        expect(hoteles.map((h) => h.nombre)).toEqual(['Hôtel Montmartre', 'Le Grand Seine']);
        expect(hoteles[1].disponible).toBe(false);
    });

    test('propaga el error del resolver cuando el destino es desconocido', async () => {
        await expect(getFlights('atlantis')).rejects.toThrow('Destino desconocido: "atlantis"');
        await expect(getHotels('atlantis')).rejects.toThrow('Destino desconocido: "atlantis"');
    });

    test('lanza un error de red simulado cuando fail es true', async () => {
        await expect(getFlights('paris', { fail: true })).rejects.toThrow(
            'Error de red simulado en GraphQL'
        );
    });

    test('lanza AbortError si la señal ya fue cancelada', async () => {
        const controller = new AbortController();
        controller.abort();

        await expect(getHotels('paris', { signal: controller.signal })).rejects.toMatchObject({
            name: 'AbortError',
        });
    });

    test('lanza un error HTTP cuando el endpoint GraphQL responde con estado no ok', async () => {
        server.use(http.post('/graphql', () => new HttpResponse(null, { status: 503 })));

        await expect(graphqlRequest(FLIGHTS_QUERY, { destinationId: 'paris' })).rejects.toThrow(
            'GraphQL HTTP 503'
        );
    });

    test('el handler devuelve errors cuando el cuerpo de la petición es inválido', async () => {
        const res = await fetch('/graphql', { method: 'POST', body: 'no-es-json' });
        const json = await res.json();

        expect(res.status).toBe(200);
        expect(json.errors[0].message).toEqual(expect.any(String));
    });
});

describe('Componentes auxiliares', () => {
    test('Navbar, DestinationCard, EmptyState y Footer renderizan correctamente', () => {
        render(
            <MemoryRouter>
                <Navbar />
                <DestinationCard
                    destino={{
                        id: 'paris',
                        emoji: '🗼',
                        nombre: 'París',
                        pais: 'Francia',
                        descripcion: 'Ciudad de la luz',
                        actividades: ['Torre Eiffel'],
                    }}
                />
                <EmptyState />
                <Footer />
            </MemoryRouter>
        );

        expect(screen.getAllByText(/París/i).length).toBeGreaterThan(0);
    });
});
