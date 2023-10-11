import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import "bootstrap/dist/css/bootstrap.min.css";
import FilmList from "../../components/FilmList/FilmList";
import "./FavoritesPage.css";
import { useNavigate } from "react-router";

interface FavoritePageProps {
    movieData: Movie[];
}

const FavoritePage = ({ movieData }: FavoritePageProps) => {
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

    // User can only view favorites page if logged in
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
                        <p className="numMovies">
                            Number of favorite movies: {favoriteMovies.length}
                        </p>
                        <FilmList movies={favoriteMovies} />
                    </>
                )}
            </article>
        );
    } else {
        // If a user is not logged in, send them back to the home page
        navigate("/");
    }
};

export default FavoritePage;
