/// <reference types="Cypress" />

describe("Movie", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit(
            "http://localhost:5173/project2/movies/6537a6c5b08f876e9472823c"
        );
    });

    it("h1 should display the correct text", () => {
        cy.get("h1").should("contain", "The Shawshank Redemption");
    });

    it("the search bar should exist", () => {
        cy.get("[data-test='search-bar']").should("exist");
    });

    it("the footer should exist", () => {
        cy.get("[data-test='footer']").should("exist");
    });

    it("favorite button should exist", () => {
        cy.get("[data-test='favorite-button not-clicked']").should("exist");
    });

    it("when click on favorite-button, movie should appear in favorites", () => {
        cy.get("[data-test='favorite-button not-clicked']").click();
        cy.get("[data-test='favorite-button clicked']").should("exist");
        cy.visit("http://localhost:5173/project2/favorites");
        cy.get("[title='The Shawshank Redemption']").should("exist");
    });

    it("should display information in table", () => {
        cy.get("[data-test='content-info']").should("exist");
    });
});
