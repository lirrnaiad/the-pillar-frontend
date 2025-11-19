import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  // Ensure this matches your Spring Boot port and endpoint
  uri: 'http://localhost:8080/graphql',
  cache: new InMemoryCache(),
});

export default client;