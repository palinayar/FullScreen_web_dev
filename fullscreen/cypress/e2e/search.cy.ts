/// <reference types="Cypress" />

describe("Search", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/search");
    });

    it("h1 should display the correct text", () => {
        cy.get("h1").should("contain", "Search Results");
    });

    it("show correct text when no results matching search", () => {
        cy.get("[data-test='search-input'").type("qwerty");
        cy.get("[data-test='search-button'").click();
        cy.get("[data-test='no-results'").should(
            "contain",
            `There are no movies matching your search "qwerty". The available search-fields are title, release year, director and actors. You can also try to change the filter, which is currently set to "None".`
        );
    });

    it("show correct movie when searching for title", () => {
        cy.get("[data-test='search-input'").type("Forrest Gump");
        cy.get("[data-test='search-button'").click();
        cy.get("[data-test='movie-card'").click();
        cy.url().should("include", "/movies/6537a6c5b08f876e94728247");
    });

    it("show correct number of movies when searching for title and clicking on load more button", () => {
        cy.get("[data-test='search-input'").type("the");
        cy.get("[data-test='search-button'").click();
        cy.get("[data-test='movie-card'").should("have.length", 16);
        cy.get("[data-test='load-more-button'").click();
        cy.get("[data-test='movie-card'").should("have.length", 24);
    });
});
