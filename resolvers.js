const resolvers = {
  Query: {
    users: () => [{ id: "1", name: "Alice", email: "a@example.com" }]
  },
  Mutation: {
    createUser: (_, { name, email }) => ({ id: Date.now().toString(), name, email })
  }
};
module.exports = resolvers;
