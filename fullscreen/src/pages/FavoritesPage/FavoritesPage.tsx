import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import "bootstrap/dist/css/bootstrap.min.css";
import FilmList from "../../components/FilmList/FilmList";

interface FavoritePageProps {
    movieData: Movie[];
}

const FavoritePage = ({ movieData }: FavoritePageProps) => {
    const favoriteMovieIds = useRecoilValue(favoriteMovieIdsState);

    const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);

    useEffect(() => {
        const favorites = movieData.filter((movie) =>
            favoriteMovieIds.includes(movie.title)
        );
        setFavoriteMovies(favorites);
    }, [favoriteMovieIds, movieData]);

    return (
        <article>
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
};

export default FavoritePage;
