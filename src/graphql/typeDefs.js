import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Repository {
    id: ID!
    name: String!
    description: String!
    language: String!
    stars: Int!
    lastUpdated: String!
    private: Boolean!
    defaultBranch: String!
    url: String!
  }   

  type Query {
    repositories(first: Int!): [Repository!]!
  }
`;
