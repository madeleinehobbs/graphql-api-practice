const { GraphQLError } = require("graphql");
function requireAuth(context) {
  if (!context.user) {
    throw new GraphQLError("Not authenticated", {
      extensions: { code: "UNAUTHENTICATED" }
    });
  }
}
module.exports = { requireAuth };
