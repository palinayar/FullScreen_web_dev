import FilmCard from "../FilmCard/FilmCard";
import { RawMovieData } from "../../types/MovieTypes";
import "./FilmList.css";

interface filmListProps {
    movies: RawMovieData[];
}

const FilmList = ({ movies }: filmListProps) => {
    if (!movies || !Array.isArray(movies)) {
        return <div>No movies to display.</div>;
    }
    return (
        <article className="film-card-container">
            {movies.map((movie, index) => (
                <FilmCard key={index} movie={movie} />
            ))}
        </article>
    );
};

export default FilmList;
