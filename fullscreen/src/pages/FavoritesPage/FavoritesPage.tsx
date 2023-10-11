// External imports
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { useNavigate } from "react-router";

// Internal imports
import FilmList from "../../components/FilmList/FilmList";
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import { Movie } from "../../types/MovieTypes";

// CSS/Style imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./FavoritesPage.css";

interface FavoritePageProps {
    movieData: Movie[];
}

/**
 * FavoritePage component which displays a list of the user's favorite movies.
 *
 * The component interacts with Recoil state to access the user's list of favorite movies
 * and renders either a message indicating that there are no favorite movies, or a FilmList
 * of all favorited movies.
 *
 * @param {Movie[]} movieData - Array containing movie data.
 * @returns JSX.Element | void - Rendered component with favorite movies or redirects user.
 */
const FavoritePage = ({ movieData }: FavoritePageProps) => {
    // Using Recoil to retrieve array of favorite movie ids from global state
    const favoriteMovieIds = useRecoilValue(favoriteMovieIdsState);
    const isSignedInValue = localStorage.getItem("isSignedIn");
    const navigate = useNavigate();
    const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);

    useEffect(() => {
        const favorites = movieData.filter((movie) =>
            favoriteMovieIds.includes(movie.title)
        );
        setFavoriteMovies(favorites);
    }, [favoriteMovieIds, movieData]);

    if (isSignedInValue !== null && JSON.parse(isSignedInValue)) {
        return (
            <article>
                <style type="text/css">
                    {`
                            .film-card-wrapper {
                                margin-bottom: 15px;
                                margin-left: 15px;
                                items-align: right;
                            }
                        `}
                </style>
                <h2>Favorite Movies</h2>
                {favoriteMovies.length === 0 ? (
                    <p>No favorite movies selected.</p>
                ) : (
                    <>
                        <p className="favorite-num-movies">
                            Number of favorite movies: {favoriteMovies.length}
                        </p>
                        <FilmList movies={favoriteMovies} />
                    </>
                )}
            </article>
        );
    } else {
        // If user is not signed in, redirect to home page
        navigate("/");
    }
};

export default FavoritePage;
