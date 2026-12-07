import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

// Servidor MSW para Node (Jest): intercepta las peticiones REST y GraphQL en las pruebas.
export const server = setupServer(...handlers);
