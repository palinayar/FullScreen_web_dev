// External imports
import React from "react";
import ReactDOM from "react-dom/client";
import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";
import { RecoilRoot } from "recoil";

// Internal imports
import App from "./App.tsx";

// CSS imports
import "./index.css";

const client = new ApolloClient({
    uri: "http://localhost:4000/graphql",
    cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <ApolloProvider client={client}>
            <RecoilRoot>
                <App />
            </RecoilRoot>
        </ApolloProvider>
    </React.StrictMode>
);
