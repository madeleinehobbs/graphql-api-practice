const { PubSub } = require("graphql-subscriptions");
const pubsub = new PubSub();
const resolvers = {
  Subscription: {
    userAdded: { subscribe: () => pubsub.asyncIterator(["USER_ADDED"]) }
  }
};
module.exports = { pubsub, resolvers };
