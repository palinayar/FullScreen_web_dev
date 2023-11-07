// External imports
import { useRecoilValue } from "recoil";

// Internal imports
import FilmList from "../../components/FilmList/FilmList";
import { RawMovieData } from "../../types/MovieTypes";
import { GET_FAVORITE_MOVIES } from "../../graphql/favorites/favoritesQueries";
import { userState } from "../../recoil/atoms/userState";

// CSS/Style imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./FavoritesPage.css";
import { useQuery } from "@apollo/client";

/**
 * FavoritePage component which displays a list of the user's favorite movies.
 *
 * The component interacts with Recoil state to access the user's list of favorite movies
 * and renders either a message indicating that there are no favorite movies, or a FilmList
 * of all favorited movies.
 *
 * @returns JSX.Element | void - Rendered component with favorite movies or message indicating no favorite movies
 */

const FavoritePage = () => {
    // Using Recoil to retrieve the user's ID from global state
    const userIdString = useRecoilValue(userState);

    const userId = userIdString ? JSON.parse(userIdString) : null;

    // Apollo Client's useQuery hook to fetch favorite movies
    const { data, loading, error } = useQuery(GET_FAVORITE_MOVIES, {
        variables: { userId: userId },
    });

    console.log("Favorite movies data", data);

    // If there's no data yet, return a loading state
    if (loading) return <p>Loading...</p>;
    // If there was an error fetching the data, return an error state
    if (error) {
        console.log("Error fetching favorite movies", error);
        return <p>An error occurred while fetching favorite movies.</p>;
    }

    // If data is loaded, extract the favorite movies
    const favoriteMovies: RawMovieData[] = data.user.favoriteList.movies;
    console.log("Favorite movies", favoriteMovies);

    return (
        <>
            <header id="main" role="banner">
                <h1 className="fav-h1">Favorite Movies</h1>
            </header>
            <main>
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
            </main>
        </>
    );
};

export default FavoritePage;
