import { NavLink } from "react-router-dom";
import "./FilmCard.css";

interface FilmCardProps {
    movie: Movie;
}

const FilmCard = ({ movie }: FilmCardProps) => {
    return (
        <article className="film-card">
            <NavLink
                to={"/movies/" + movie.title + "-" + movie.releaseYear}
                style={{ textDecoration: "none", color: "#5B5B5B" }}
            >
                <img
                    className="movie-poster"
                    src={movie.posterLink}
                    alt={movie.title}
                />
                <p className="movie-title">
                    <b>{movie.title}</b>
                </p>
            </NavLink>
        </article>
    );
};

export default FilmCard;
