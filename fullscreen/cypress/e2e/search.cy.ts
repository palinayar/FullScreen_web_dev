/// <reference types="Cypress" />

describe("Search", () => {
    beforeEach(() => {
        /* bytt ut med vm? */
        cy.visit("http://localhost:5173/project2/search");
    });

    it("h1 should display the correct text", () => {
        cy.get("h1").should("contain", "Search Results");
    });

    it("the search bar should exist", () => {
        cy.get("[data-test='search-bar']").should("exist");
    });

    it("the footer should exist", () => {
        cy.get("[data-test='footer']").should("exist");
    });

    it("filter button and choices should exist", () => {
        cy.get("[data-test='filter-button']").should("exist");
        cy.get("[data-test='filter-choice']").should("have.length", 14);
    });

    it("show correct text when no results matching search", () => {
        cy.get("[data-test='search-input'").type("qwerty");
        /* cy.get("[data-test='search-button'").click(); */
        cy.get("[data-test='no-results'").should(
            "contain",
            `There are no movies matching your search "qwerty". The available search-fields are title, release year, director and actors. You can also try to change the filter, which is currently set to "None".`
        );
    });

    it("load more button should be visible", () => {
        cy.get("[data-test='movie-card'").should("have.length", 16);
        cy.get("[data-test='load-more-button'").click();
        cy.get("[data-test='movie-card'").should("have.length", 24);
    });

    it("show correct movie when searching for title", () => {
        cy.get("[data-test='search-input'").type("Forrest Gump");
        /* cy.get("[data-test='search-button'").click(); */
        cy.get("[data-test='movie-card'").click();
        cy.url().should("include", "/movies/6537a6c5b08f876e94728247");
    });

    it("should handle search with only whitespace", () => {
        cy.get("[data-test='search-input'").type(" ");
        cy.get("[data-test='search-input'").should("be.empty");
        cy.get("[data-test='movie-card'").should("have.length", 16);
    });

    it("show correct number of movies when searching for title and clicking on load more button", () => {
        cy.get("[data-test='search-input'").type("the");

        cy.get("[data-test='movie-card'").should("have.length", 16);
        cy.get("[data-test='load-more-button'").click();
        cy.get("[data-test='movie-card'").should("have.length", 24);
    });

    it("show correct movies when applying filter", () => {
        cy.get("[data-test='filter-button'").click();
        cy.get("[data-test='filter-choice'").eq(1).click();
        cy.get("[data-test='movie-card']").should("have.length", 16);
        cy.get("[data-test='filter-button'").click();
        cy.get("[data-test='filter-choice'").eq(2).click();
        cy.get("[data-test='movie-card']").should("have.length", 16);
    });

    it("show correct sorting order when changing sort option", () => {
        cy.get("[data-test='sort-button'").click();
        cy.get("[data-test='sort-choice'").eq(5).click();
        cy.get("[title='Zulu']").should("exist");
        cy.get("[data-test='movie-card'").should("have.length", 16);
        cy.get("[data-test='load-more-button'").should("exist");
        cy.get("[data-test='sort-button'").click();
        cy.get("[data-test='sort-choice'").eq(4).click();
        cy.get("[title='Zulu']").should("not.exist");
        cy.get("[title='(500) Days of Summer']").should("exist");
        cy.get("[data-test='movie-card'").should("have.length", 16);
        cy.get("[data-test='load-more-button'").should("exist");
    });

    it("show correct movies when changing filter, but search is types", () => {
        cy.get("[data-test='filter-button'").click();
        cy.get("[data-test='filter-choice'").eq(2).click();
        cy.get("[data-test='search-input'").type("Tarantino");
        cy.get("[data-test='no-results'").should(
            "contain",
            `There are no movies matching your search "Tarantino". The available search-fields are title, release year, director and actors. You can also try to change the filter, which is currently set to "Animation".`
        );
        cy.get("[data-test='filter-button'").click();
        cy.get("[data-test='filter-choice'").eq(3).click();
        cy.get("[data-test='movie-card']").should("have.length", 1);
        cy.get("[data-test='filter-button'").click();
        cy.get("[data-test='filter-choice'").eq(4).click();
        cy.get("[data-test='movie-card']").should("have.length", 7);
    });

    it("show correct movies when searching from homepage", () => {
        cy.visit("http://localhost:5173/project2/");
        cy.get("[data-test='search-input'").type("Tom");
        cy.get("[data-test='search-button'").click();
        cy.get("[data-test='movie-card']").should("have.length", 16);
        cy.get("[data-test='load-more-button'").should("exist");
    });
});
