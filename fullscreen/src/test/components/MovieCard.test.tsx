// External imports
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { RecoilRoot } from "recoil";
import { MockedProvider } from "@apollo/client/testing";

// Internal imports
import MovieCard from "../../components/MovieCard/MovieCard";
import { Movie } from "../../types/MovieTypes";
import { mockGetAllMovies } from "../mocks/movieMocks";

describe("MovieCard", () => {
    const movie: Movie = {
        _id: "actual-id",
        Poster_Link: "Poster URL",
        Series_Title: "Test Movie",
        Released_Year: 2021,
        Runtime: "142 min",
        Genre: "Drama",
        IMDB_Rating: 9.4,
        Overview: "Overview",
        Meta_score: 78,
        Director: "Director 1",
        Star1: "Star 1",
        Star2: "Star 2",
        Star3: "Star 3",
        Star4: "Star 4",
        No_of_Votes: 3000000,
    };

    beforeEach(() => {
        render(
            <MemoryRouter>
                <MockedProvider mocks={mockGetAllMovies} addTypename={false}>
                    <RecoilRoot>
                        <MovieCard movie={movie} />
                    </RecoilRoot>
                </MockedProvider>
            </MemoryRouter>
        );
    });

    afterEach(() => {
        cleanup();
    });

    it("renders the MovieCard component", () => {
        const movieCard = screen.getByTestId("movie-card");
        expect(movieCard).toBeVisible();
    });

    it("matches snapshot", () => {
        const movieCard = screen.getByTestId("movie-card");
        expect(movieCard).toMatchSnapshot();
    });

    it("renders the correct movie poster image", () => {
        const moviePoster = screen.getByTestId("movie-poster");
        expect(moviePoster).toHaveAttribute("src", movie.Poster_Link);
    });

    it("contains a NavLink that points to the movie details page", () => {
        const movieNavLink = screen
            .getByTestId("movie-card")
            .querySelector("a");
        expect(movieNavLink).toHaveAttribute("href", `/movies/${movie._id}`);
    });

    it("renders favorite button", async () => {
        const movieCard = screen.getByTestId("movie-card");
        const favoriteButton = within(movieCard).getByTestId(
            "favorite-button not-clicked"
        );
        expect(favoriteButton).toBeVisible();
    });
});
