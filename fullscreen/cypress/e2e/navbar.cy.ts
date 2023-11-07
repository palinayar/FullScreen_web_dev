/// <reference types="Cypress" />

describe("Navbar", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/");
    });

    it("FullScreen button should bring user to home page", () => {
        cy.get("[data-test='home-page-button']").click();
        cy.url().should("include", "/");
    });

    it("Favorites button shpuld bring user to favorite page", () => {
        cy.get("[data-test='favorite-page-button']").click();
        cy.url().should("include", "/Favorites");
    });

    it("Search button should bring user to search page", () => {
        cy.get("[data-test='search-button']").click();
        cy.url().should("include", "/search/");
    });
});
