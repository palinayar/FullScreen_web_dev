// External imports
import { useRecoilValue, useSetRecoilState } from "recoil";
import { useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

// Internal imports
import MovieList from "../../components/MovieList/MovieList";
import { GET_FAVORITE_MOVIES } from "../../graphql/favorites/favoritesQueries";
import { userState } from "../../recoil/atoms/userState";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { errorState } from "../../recoil/atoms/errorState";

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
    const setError = useSetRecoilState(errorState);
    const navigate = useNavigate();

    // After a refresh the recoil state is lost, so we need to fetch the userId from localStorage
    userId ? userId : JSON.parse(localStorage.getItem("userId")!);

    // Apollo Client's useQuery hook to fetch favorite movies
    const { data, loading, error } = useQuery(GET_FAVORITE_MOVIES, {
        variables: { userId: userId },
    });

    useEffect(() => {
        if (error) {
            console.log("An error occurred:", error);
            setError("An error occurred while fetching favorite movies.");
            navigate("/error");
        }
    }, [error, setError, navigate]);

    if (loading) return <LoadingSpinner />;

    if (!data && !loading) {
        return (
            <p>
                No favorite movies available. Start adding your favorite movies!
            </p>
        );
    }

    useEffect(() => {
        if (error) {
            console.log("An error occurred:", error);
            setError("An error occurred while fetching favorite movies.");
            navigate("/error");
        }
    }, [error, setError, navigate]);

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
            <header id="main" role="banner" data-test="favorite-page-header">
                <h1 className="fav-h1">Favorite Movies</h1>
            </header>
            <main>
                <p className="favorite-num-movies">
                    Number of favorite movies:{" "}
                    {data.user.favoriteList.movies.length}
                </p>
                <MovieList movies={data.user.favoriteList.movies} />
            </main>
        </>
    );
};

export default FavoritePage;
