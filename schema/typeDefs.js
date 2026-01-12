import gql from "graphql-tag";


const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Task {
    id: ID!
    name: String!
    startTime: String
    endTime: String
    owner: String
    tab: String
  }

  type Query {
    users: [User]
    tasks(tab: String, search: String): [Task]
    task(id: ID!): Task
  }

  type Mutation {
    createUser(name: String!, email: String!): User

    createTask(name: String!, startTime: String, endTime: String, owner: String, tab: String): Task
    updateTask(id: ID!, name: String, startTime: String, endTime: String, owner: String, tab: String): Task
    deleteTask(id: ID!): Boolean
  }
`;

export default typeDefs;
