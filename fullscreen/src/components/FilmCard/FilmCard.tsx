import { NavLink } from "react-router-dom";
import "./FilmCard.css";

interface FilmCardProps {
    movie: Movie;
}

const FilmCard = ({ movie }: FilmCardProps) => {
    const to = { pathname: `/movies/${movie.title}/${movie.releaseYear}` };

    return (
        <article className="film-card-wrapper">
            <article className="film-card">
                <NavLink
                    to={to}
                    style={{ textDecoration: "none", color: "#5B5B5B" }}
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
