// External imports
import { render, waitFor, screen, cleanup } from "@testing-library/react";
import { RecoilRoot } from "recoil";
import { MemoryRouter } from "react-router-dom";

// Internal imports
import Navbar from "../../components/Navbar/NavbarSearch";

describe("Navbar", () => {
    beforeEach(() => {
        render(
            <MemoryRouter>
                <RecoilRoot>
                    <Navbar />
                </RecoilRoot>
            </MemoryRouter>
        );
    });

    afterEach(() => {
        cleanup();
    });

    it("renders navbar correctly", async () => {
        await waitFor(() => {
            const NavbarSearchElement = screen.getByTestId("search-bar");
            if (NavbarSearchElement) {
                expect(NavbarSearchElement).toMatchSnapshot();
            }
        });
    });

    it("renders homepage button", async () => {
        await waitFor(() => {
            const homeButtonElement = screen.getByTestId("home-page-button");
            if (homeButtonElement) {
                expect(homeButtonElement).toBeVisible();
            }
        });
    });

    it("contains a NavLink that points to the home page", async () => {
        await waitFor(() => {
            const movieNavLink = screen.getByTestId("home-page-button");
            expect(movieNavLink).toHaveAttribute("href", "/");
        });
    });

    it("renders favorites page button", async () => {
        await waitFor(() => {
            const favoritesPageButtonElement = screen.getByTestId(
                "favorite-page-button"
            );
            if (favoritesPageButtonElement) {
                expect(favoritesPageButtonElement).toBeVisible();
            }
        });
    });

    it("contains a NavLink that points to the favorites page", async () => {
        await waitFor(() => {
            const movieNavLink = screen.getByTestId("favorite-page-button");
            expect(movieNavLink).toHaveAttribute("href", "/favorites");
        });
    });

    it("renders search bar", async () => {
        await waitFor(() => {
            const searchBarElement = screen.getByTestId("search-input");
            if (searchBarElement) {
                expect(searchBarElement).toBeVisible();
            }
        });
    });

    it("renders search button", async () => {
        await waitFor(() => {
            const searchBarElement = screen.getByTestId("search-button");
            if (searchBarElement) {
                expect(searchBarElement).toBeVisible();
            }
        });
    });

    it("contains a NavLink that points to the search page", async () => {
        await waitFor(() => {
            const movieNavLink = screen.getByTestId("search-button");
            expect(movieNavLink).toHaveAttribute("href", "/search/");
        });
    });
});
