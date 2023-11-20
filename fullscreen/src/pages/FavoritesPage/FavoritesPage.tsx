// External imports
import { useRecoilValue } from "recoil";
import { useQuery } from "@apollo/client";

// Internal imports
import MovieList from "../../components/MovieList/MovieList";
import { GET_FAVORITE_MOVIES } from "../../graphql/favorites/favoritesQueries";
import { userState } from "../../recoil/atoms/userState";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { Movie } from "../../types/MovieTypes";

// CSS/Style imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./FavoritesPage.css";

/**
 * FavoritePage component which displays a list of the user's favorite movies.
 *
 * The component fetches a favoriteList based on the userID,
 * and renders either a message indicating that there are no favorite movies, or a MovieList
 * of all favorited movies.
 *
 * @returns JSX.Element | void - Rendered component with favorite movies or message indicating no favorite movies
 */

const FavoritePage = () => {
    const userId = useRecoilValue(userState);

    // After a refresh the recoil state is lost, so we need to fetch the userId from localStorage
    userId ? userId : JSON.parse(localStorage.getItem("userId")!);

    // Apollo Client's useQuery hook to fetch favorite movies
    const { data, loading, error } = useQuery(GET_FAVORITE_MOVIES, {
        variables: { userId: userId },
    });

    if (error) {
        console.log("Error fetching favorite movies", error);
        return <p>An error occurred while fetching favorite movies.</p>;
    }

    const favoriteMovies: Movie[] = loading
        ? []
        : data.user.favoriteList.movies;

    return (
        <>
            <style type="text/css">
                {`
                    .movie-card-wrapper {
                        margin-bottom: 0.938rem;
                        margin-left: 0.938rem;
                        items-align: right;
                    }
        `}
            </style>
            <header id="main" role="banner">
                <h1 className="fav-h1">Favorite Movies</h1>
            </header>
            <main>
                {loading ? (
                    <LoadingSpinner />
                ) : favoriteMovies.length === 0 ? (
                    <p>No favorite movies selected.</p>
                ) : (
                    <>
                        <p className="favorite-num-movies">
                            Number of favorite movies: {favoriteMovies.length}
                        </p>
                        <MovieList movies={favoriteMovies} />
                    </>
                )}
            </main>
        </>
    );
};

export default FavoritePage;
