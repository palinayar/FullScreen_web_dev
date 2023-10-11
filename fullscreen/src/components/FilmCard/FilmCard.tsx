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
                        <p className="movie-title">{movie.title}</p>
                    </article>
                </NavLink>
            </article>
        </article>
    );
};

export default FilmCard;
