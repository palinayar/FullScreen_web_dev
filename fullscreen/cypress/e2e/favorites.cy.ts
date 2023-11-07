/// <reference types="Cypress" />

describe("Favorites", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/Favorites");
    });

    it("h1 should display the correct text", () => {
        cy.get("h1").should("contain", "Favorite Movies");
    });
});
