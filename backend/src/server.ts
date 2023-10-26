import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs, resolvers } from "./schema";

const server = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers,
});

// Host Apollo server on port 4000
startStandaloneServer(server, {
    listen: { port: 4000 },
})
    .then(({ url }) => {
        console.log(`Server ready at ${url}`);
    })
    .catch((error) => {
        console.error(`Server failed to start: ${error.message}`);
    });
