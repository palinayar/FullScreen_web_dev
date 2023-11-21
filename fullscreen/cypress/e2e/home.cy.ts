/// <reference types="Cypress" />

describe("Home", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/project2/");
    });

    it("h1 should display the correct text", () => {
        cy.get("[data-test='home-heading']")
            .should("exist")
            .contains("Welcome to FullScreen!");
    });

    it("the search bar should exist", () => {
        cy.get("[data-test='search-bar']").should("exist");
    });

    it("the footer should exist", () => {
        cy.get("[data-test='footer']").should("exist");
    });

    it("the video-player should exist", () => {
        cy.get("[data-test='video-player']").should("exist");
    });

    it("the first carousel headings should display correct text", () => {
        cy.get("[data-test='carousel-headings']")
            .eq(0)
            .contains("Top Rated Movies");
        cy.get("[data-test='carousel-headings']")
            .eq(1)
            .contains("New Releases");
        cy.get("[data-test='carousel-headings']").eq(2).contains("Staff Picks");
    });

    it("should display the correct number of movies", () => {
        cy.get("[data-test='movie-card']").should("have.length", 72);
    });

    it("clicking on a movie should bring user to movie page", () => {
        cy.get("[data-test='movie-card']").eq(0).click();
        cy.url().should("include", "/movies/6537a6c5b08f876e9472823c");
    });

    it("when clicking on arrowbutton on carousel, the movies should change", () => {
        cy.get(".carousel-control-next").eq(1).click();
        cy.get("[title='The Dark Knight']").should("exist");
        cy.get(".carousel-control-prev").eq(1).click();
        cy.get("[title='The Dark Knight']").should("not.be.visible");
    });
});
