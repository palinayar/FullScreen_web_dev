/// <reference types="Cypress" />

describe("Favorites", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/project2/favorites");
    });

    it("h1 should display the correct text", () => {
        cy.visit("http://localhost:5173/project2/");
        cy.visit("http://localhost:5173/project2/favorites");
        cy.get("h1").should("contain", "Favorite Movies");
    });

    it("the search bar should exist", () => {
        cy.get("[data-test='search-bar']").should("exist");
    });

    it("the footer should exist", () => {
        cy.get("[data-test='footer']").should("exist");
    });

    it("should display the correct number of movies when no favorites", () => {
        cy.get("[data-test='movie-card']").should("not.exist");
    });

    it("should display correct text when no movies in favorites", () => {
        cy.get("[data-test='no-favorites']").should(
            "contain",
            "You have no movies in your favorites. Go to the home page and add some!"
        );
    });

    it("clicking on favorite button should add/remove movies to/from favorite list", () => {
        cy.visit("http://localhost:5173/project2/");
        cy.get("[data-test='favorite-button not-clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button not-clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button not-clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button clicked']").should(
            "have.length",
            3
        );
        cy.visit("http://localhost:5173/project2/favorites");
        cy.get("[data-test='movie-card']").should("have.length", 3);
        cy.get("[data-test='number-favorites']").should(
            "contain",
            "Number of favorite movies: 3"
        );
        cy.visit("http://localhost:5173/project2/");
        cy.get("[data-test='favorite-button clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button clicked']").eq(0).click();
        cy.wait(500);
        cy.get("[data-test='favorite-button clicked']").should(
            "have.length",
            0
        );
    });
});
