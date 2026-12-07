import { buildSchema } from 'graphql';

export const schema = buildSchema(`
  type Flight {
    id: ID!
    aerolinea: String!
    origen: String!
    salida: String!
    llegada: String!
    precio: Float!
    asientosDisponibles: Int!
    disponible: Boolean!
  }

  type Hotel {
    id: ID!
    nombre: String!
    estrellas: Int!
    precioPorNoche: Float!
    desde: String!
    hasta: String!
    habitacionesDisponibles: Int!
    disponible: Boolean!
  }

  type Query {
    flights(destinationId: ID!): [Flight!]!
    hotels(destinationId: ID!): [Hotel!]!
  }
`);
