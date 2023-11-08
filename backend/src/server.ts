// External imports
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// Internal imports
import { typeDefs, resolvers } from "./schema";
import db from "./db/conn";

// Wait for the MongoDB connection to establish before starting the Apollo server
db.then(() => {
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
}).catch((error) => {
    console.error(`Could not connect to MongoDB: ${error.message}`);
});
