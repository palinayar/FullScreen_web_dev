// External imports
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { MockedProvider } from "@apollo/client/testing";
import { RecoilRoot } from "recoil";

// Internal imports
import MovieList from "../../components/MovieList/MovieList";
import { Movie } from "../../types/MovieTypes";
import { mockGetAllMovies, mockedMovies } from "../mocks/movieMocks";

describe("MovieList", () => {
    const movies: Movie[] = mockedMovies.slice(0, 3);

    it("renders items", () => {
        render(
            <MemoryRouter>
                <MockedProvider mocks={mockGetAllMovies} addTypename={false}>
                    <RecoilRoot>
                        <MovieList movies={movies} />
                    </RecoilRoot>
                </MockedProvider>
            </MemoryRouter>
        );

        const movieListElement = screen.getAllByTestId("movie-card-container");
        const movieCardElements = within(movieListElement[0]).getAllByTestId(
            "movie-card"
        );
        if (movieCardElements) {
            expect(movieCardElements.length).toBe(3);
        }

        expect(movieCardElements).toMatchSnapshot();
    });

    it("does not render items", () => {
        render(
            <MemoryRouter>
                <MockedProvider mocks={mockGetAllMovies} addTypename={false}>
                    <RecoilRoot>
                        <MovieList movies={[]} />
                    </RecoilRoot>
                </MockedProvider>
            </MemoryRouter>
        );

        const emptyMovieListElement = screen.getByTestId("empty-list");
        expect(emptyMovieListElement).toBeInTheDocument();
    });
});
