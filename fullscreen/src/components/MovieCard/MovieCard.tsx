// External imports
import { NavLink } from "react-router-dom";
import { Movie } from "../../types/MovieTypes";

// Internal imports
import FavoriteButton from "../FavoriteButton/FavoriteButton";

// CSS imports
import "./MovieCard.css";

interface MovieCardProps {
    movie: Movie;
}

/**
 * MovieCard displays a clickable movie poster and title.
 **/
const MovieCard = ({ movie }: MovieCardProps) => {
    // Path for navigation to the movie’s detail page.
    const to = {
        pathname: `/movies/${movie._id}`,
    };

    return (
        <section
            className="movie-card-wrapper"
            data-test="movie-card"
            data-toggle="tooltip"
            data-placement="top"
            title={movie.Series_Title}
        >
            <section className="movie-card">
                <figure className="fav-button">
                    <FavoriteButton movieId={movie._id}></FavoriteButton>
                </figure>
                <NavLink
                    to={to}
                    style={{ textDecoration: "none", color: "#782581" }}
                >
                    <img
                        className="movie-poster"
                        src={movie.Poster_Link}
                        alt={movie.Series_Title}
                        data-test="movie-poster"
                    />
                </NavLink>
            </section>
        </section>
    );
};

export default MovieCard;
