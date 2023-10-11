import FilmCard from "../FilmCard/FilmCard";
import { Movie } from "../../types/MovieTypes";
import "./FilmList.css";

interface filmListProps {
    movies: Movie[];
}

const FilmList = ({ movies }: filmListProps) => {
    return (
        <article className="film-card-container">
            {movies.map((movie, index) => (
                <FilmCard key={index} movie={movie} />
            ))}
        </article>
    );
};

export default FilmList;
