import { NavLink } from "react-router-dom";
import { Movie } from "../../types/MovieTypes";
import "./FilmCard.css";

interface FilmCardProps {
    movie: Movie;
}

/**
 * FilmCard displays a clickable movie poster and title.
 *
 * Props:
 * - movie: Contains `title`, `releaseYear`, and `posterLink` of a movie.
 */
const FilmCard = ({ movie }: FilmCardProps) => {
    // Converts movie title to a URL-friendly string.
    const formatMovieTitle = (title: string) => {
        return title.replace("?", "%3F");
    };

    if (typeof movie.title === "number") {
        movie.title = String(movie.title);
    }

    // Path for navigation to the movie’s detail page.
    const to = {
        pathname: `/movies/${formatMovieTitle(movie.title)}/${
            movie.releaseYear
        }`,
    };

    // Adjusts font size based on title length for visual consistency.
    const titleLength = movie.title.length;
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
