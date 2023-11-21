/// <reference types="Cypress" />

describe("Error", () => {
    it("error page should appear when the POST-request is empty in HomePage", () => {
        // Intercept the request to the movies endpoint and force it to fail
        cy.visit("http://localhost:5173/project2/");
        cy.intercept("POST", "http://localhost:4000/graphql", {
            forceNetworkError: true,
        }).as("getMovies");

        // Wait for the intercepted request and check if the error page is displayed
        cy.wait("@getMovies");

        // Assert that the error page is displayed
        cy.location("pathname").should("equal", "/project2/error");
        cy.get("[data-test='error-heading']").contains("Oops!");
        cy.get("[data-test='error-page']").contains("Something went wrong.");
    });

    it("error page should appear when the POST-request is empty in FavoritesPage", () => {
        // Intercept the request to the movies endpoint and force it to fail
        cy.visit("http://localhost:5173/project2/favorites");
        cy.intercept("POST", "http://localhost:4000/graphql", {
            forceNetworkError: true,
        }).as("getMovies");

        // Wait for the intercepted request and check if the error page is displayed
        cy.wait("@getMovies");

        // Assert that the error page is displayed
        cy.location("pathname").should("equal", "/project2/error");
        cy.get("[data-test='error-heading']").contains("Oops!");
        cy.get("[data-test='error-page']").contains("Something went wrong.");
    });

    it("error page should appear when the POST-request is empty in SearchPage", () => {
        // Intercept the request to the movies endpoint and force it to fail
        cy.visit("http://localhost:5173/project2/search");
        cy.intercept("POST", "http://localhost:4000/graphql", {
            forceNetworkError: true,
        }).as("getMovies");
        // Wait for the intercepted request and check if the error page is displayed
        cy.wait("@getMovies");

        // Assert that the error page is displayed
        cy.location("pathname").should("equal", "/project2/error");
        cy.get("[data-test='error-heading']").contains("Oops!");
        cy.get("[data-test='error-page']").contains("Something went wrong.");
    });

    it("when user goes to an unknown url, the home screen should appear", () => {
        cy.visit("http://localhost:5173/project2/unknown");
        cy.location("pathname").should("equal", "/project2/unknown");
        cy.get("[data-test='home-heading']")
            .should("exist")
            .contains("Welcome to FullScreen!");
    });
});
