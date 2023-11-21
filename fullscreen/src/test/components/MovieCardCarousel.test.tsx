// External imports
import { screen, cleanup, render, within } from "@testing-library/react";
import { RecoilRoot } from "recoil";
import { MemoryRouter } from "react-router-dom";
import { MockedProvider } from "@apollo/client/testing";

// Internal imports
import MovieCardCarousel from "../../components/MovieCardCarousel/MovieCardCarousel";
import { Movie } from "../../types/MovieTypes";
import { mockedMovies, mockGetAllMovies } from "../mocks/movieMocks";

describe("CardCarousel", () => {
    const movies: Movie[] = mockedMovies.slice(0, 7);

    beforeEach(() => {
        render(
            <MemoryRouter>
                <MockedProvider mocks={mockGetAllMovies} addTypename={false}>
                    <RecoilRoot>
                        <MovieCardCarousel movies={movies} />
                    </RecoilRoot>
                </MockedProvider>
            </MemoryRouter>
        );
    });

    afterEach(() => {
        cleanup();
    });

    it("renders correctly", () => {
        const carouselElement = screen.getByTestId("carousel");
        expect(carouselElement).toMatchSnapshot();
    });

    it("renders MovieCards", () => {
        const carouselListElement = screen.getAllByTestId("carousel-list");
        const movieCardContainerElement = within(
            carouselListElement[0]
        ).getAllByTestId("movie-card-container");
        const movieCardElement = within(
            movieCardContainerElement[0]
        ).getAllByTestId("movie-card");
        if (movieCardElement) {
            movieCardElement.forEach((element) => {
                expect(element).toBeVisible();
            });
        }
    });

    it("renders the right amount of MovieCards", () => {
        const carouselListElements = screen.getAllByTestId("carousel-list");
        const movieCardContainerElements = within(
            carouselListElements[0]
        ).getAllByTestId("movie-card-container");
        const movieCardElements = within(
            movieCardContainerElements[0]
        ).getAllByTestId("movie-card");
        if (movieCardElements.length > 0) {
            expect(movieCardElements.length).toBe(4);
        }
    });
});
