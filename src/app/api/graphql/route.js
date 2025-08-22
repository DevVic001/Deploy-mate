import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { typeDefs } from '../../../graphql/typeDefs';
import { resolvers } from '../../../graphql/resolvers';

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start once and reuse
const handler = startServerAndCreateNextHandler(server);

export const GET = handler;
export const POST = handler;
