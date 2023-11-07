import { NavLink } from "react-router-dom";
import { RawMovieData } from "../../types/MovieTypes";
import "./FilmCard.css";
import FavoriteButton from "../FavoriteButton/FavoriteButton";

interface FilmCardProps {
    movie: RawMovieData;
}

/**
 * FilmCard displays a clickable movie poster and title.
 *
 **/
const FilmCard = ({ movie }: FilmCardProps) => {
    // Path for navigation to the movie’s detail page.
    const to = {
        pathname: `/movies/${movie._id}`,
    };

    return (
        <section className="film-card-wrapper" data-test="movie-card">
            <section className="film-card">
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
                    />
                </NavLink>
            </section>
        </section>
    );
};

export default FilmCard;
