/// <reference types="Cypress" />

describe("Movie", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/movies/6537a6c5b08f876e9472823c");
    });

    it("h1 should display the correct text", () => {
        cy.get("h1").should("contain", "The Shawshank Redemption");
    });

    it("favorite button should exist", () => {
        cy.get("[data-test='favorite-button']").should("exist");
    });

    it("should display information in table", () => {
        cy.get("[data-test='content-info']").should("exist");
    });

    //little hard to find the fav-button
    /*   it("favorite button should be clickable", () => {
        cy.get(".heart-button not-favorite").should("exist");
        cy.get("[data-test='favorite-button']").click();
        cy.get(".heart-button favorite").should("not.exist");
        cy.get(".heart-button not-favorite").should("exist");
    }); */
});
