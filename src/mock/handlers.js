import { http, HttpResponse, delay } from 'msw';
import { graphql } from 'graphql';
import destinations from './destinations.json';
import { schema } from './schema.js';
import { rootValue } from './resolvers.js';

// En Jest no se simula latencia para que las pruebas sean rápidas.
const IS_TEST = typeof process !== 'undefined' && process.env?.NODE_ENV === 'test';
const REST_DELAY_MS = IS_TEST ? 0 : 350;
const GRAPHQL_DELAY_MS = IS_TEST ? 0 : 600;

export const handlers = [
    // REST mock: listar destinos (con filtro opcional ?pais=...)
    http.get('/api/destinations', async ({ request }) => {
        await delay(REST_DELAY_MS);
        const url = new URL(request.url);
        const pais = url.searchParams.get('pais');

        if (pais) {
            const filtrados = destinations.filter(
                (d) => d.pais.toLowerCase() === pais.toLowerCase()
            );
            return HttpResponse.json(filtrados, { status: 200 });
        }

        return HttpResponse.json(destinations, { status: 200 });
    }),

    // REST mock: obtener un destino por id
    http.get('/api/destinations/:id', async ({ params }) => {
        await delay(REST_DELAY_MS);
        const { id } = params;
        const found = destinations.find((d) => d.id === id);

        if (!found) {
            return HttpResponse.json(
                { message: `El destino "${id}" no existe` },
                { status: 404 }
            );
        }

        return HttpResponse.json(found, { status: 200 });
    }),

    // GraphQL mock: vuelos y hoteles por destino
    http.post('/graphql', async ({ request }) => {
        await delay(GRAPHQL_DELAY_MS);
        try {
            const body = await request.json();
            const result = await graphql({
                schema,
                source: body.query,
                rootValue,
                variableValues: body.variables,
            });
            return HttpResponse.json(result, { status: 200 });
        } catch (error) {
            return HttpResponse.json(
                { errors: [{ message: error.message || 'Error interno en GraphQL mock' }] },
                { status: 200 }
            );
        }
    }),
];