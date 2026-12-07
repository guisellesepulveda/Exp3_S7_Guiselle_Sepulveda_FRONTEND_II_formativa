import '@testing-library/jest-dom';
import { server } from './mock/server.js';

// MSW: levanta el servidor mock antes de las pruebas y falla si alguna
// petición no tiene un handler definido.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Restablece los handlers sobrescritos con server.use() en cada prueba.
afterEach(() => {
  server.resetHandlers();
  jest.clearAllMocks();
});

afterAll(() => server.close());
