// Internal imports
import MovieCard from "../MovieCard/MovieCard";
import { Movie } from "../../types/MovieTypes";

// CSS imports
import "./MovieList.css";

interface MovieListProps {
    movies: Movie[];
}

/**
 * MovieList component renders a list of movies using MovieCard components.
 *
 * @component
 * @param {Object} props - The props for the component.
 * @param {Movie[]} props.movies - An array of Movie objects to be displayed.
 * @returns {JSX.Element} The rendered MovieList component.
 */
const MovieList = ({ movies }: MovieListProps) => {
    if (!movies || !Array.isArray(movies) || movies.length === 0) {
        return <div data-test="empty-list-div">No movies to display.</div>;
    }
    return (
        <section
            className="movie-card-container"
            data-test="movie-card-container"
        >
            {movies.map((movie, index) => (
                <MovieCard key={index} movie={movie} />
            ))}
        </section>
    );
};

export default MovieList;
