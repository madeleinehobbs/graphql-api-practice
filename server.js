const { ApolloServer } = require("apollo-server");
const fs = require("fs");
const resolvers = require("./resolvers");
const server = new ApolloServer({
  typeDefs: fs.readFileSync("./schema.graphql", "utf8"),
  resolvers
});
server.listen().then(({ url }) => console.log(`Server at ${url}`));
