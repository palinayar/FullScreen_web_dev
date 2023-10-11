import { NavLink } from "react-router-dom";
import "./FilmCard.css";

interface FilmCardProps {
    movie: Movie;
}

const FilmCard = ({ movie }: FilmCardProps) => {
    const formatMovieTitle = (title: string) => {
        return title.replace("?", "%3F");
    };

    if (typeof movie.title === "number") {
        movie.title = String(movie.title);
    }
    const to = {
        pathname: `/movies/${formatMovieTitle(movie.title)}/${
            movie.releaseYear
        }`,
    };

    /* Get the length of the movie title */
    const titleLength = movie.title.length;

    /* Calculate font size based on title length, where smallest font size is 12 */
    /* and for our longest title the smallest font size is 11 for styling purposes */
    const fontSize =
        titleLength > 67 ? 11 : Math.max(12, 18 - (titleLength - 10) * 0.5);

    return (
        <article className="film-card-wrapper">
            <article className="film-card">
                <NavLink
                    to={to}
                    style={{ textDecoration: "none", color: "#782581" }}
                >
                    <img
                        className="movie-poster"
                        src={movie.posterLink}
                        alt={movie.title}
                    />
                    <article className="movie-title-container">
                        <p className="movie-title" style={{ fontSize }}>
                            {movie.title}
                        </p>
                    </article>
                </NavLink>
            </article>
        </article>
    );
};

export default FilmCard;
