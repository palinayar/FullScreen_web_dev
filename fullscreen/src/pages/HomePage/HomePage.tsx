// External Imports
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSetRecoilState } from "recoil";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Internal Imports
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ControlledCarousel from "../../components/FilmCardCarousel/FilmCardCarousel";
import { errorState } from "../../recoil/atoms/errorState";
import { getStaffPicks } from "../../utilities/movies";
import { Movie } from "../../types/MovieTypes";
import { staffMovieRecs } from "../../utilities/staticCode";
import VideoCarousel from "../../components/VideoCarousel/VideoCarousel";

// CSS/Style Imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";

interface HomePageProps {
    movieData: Movie[];
    isFetching: boolean;
}

/**
 * HomePage component that displays different sections of movies:
 * - Top rated movies
 * - New releases
 * - Staff picks
 *
 * @param {Movie[]} movieData - Array containing movie data.
 * @param {boolean} isFetching - Boolean indicating whether data is still being fetched.
 * @returns JSX.Element - The rendered component.
 */
const HomePage = ({ movieData, isFetching }: HomePageProps) => {
    const navigate = useNavigate();
    const setError = useSetRecoilState(errorState);

    useEffect(() => {
        // If data fetching is complete and there is no movie data, navigate to error page
        if (!isFetching && movieData.length === 0) {
            setError("Cannot load movies");
            navigate("/error");
        }
    }, [movieData, setError, navigate, isFetching]);

    const sortTheseMovies = [...movieData];
    const newReleases = sortTheseMovies.sort((a, b) =>
        a.releaseYear > b.releaseYear ? -1 : 1
    );

    /**
     * Render the HomePage component:
     * - Display a different section for each movie category: Top rated, New releases, Staff picks.
     * - If the data is still being fetched, display a loading spinner.
     * - Once data is fetched, display a carousel of movies for each section.
     */
    return (
        <article>
            <div>
                <Col className="title-col">
                    <text className="header-text">Welcome to Fullscreen!</text>
                </Col>
                <Row className="row-of-columns">
                    <Col className="col-8" xs={8}>
                        <VideoCarousel />
                    </Col>
                    <Col className="text-col">
                        <p className="intro-text">
                            Welcome to our movie recommendation platform!
                            Discover a world of cinema through the top 1000
                            movies from IMDb. Explore top-rated movies, the
                            latest releases, and hidden gems handpicked by our
                            team. Dive into our powerful search options, filter
                            by genre, and sort by your preferences. Let's embark
                            on a cinematic journey together!
                        </p>
                    </Col>
                </Row>
            </div>
            <h2 className="home-page-h2">Top rated movies</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel movies={movieData.slice(0, 24)} />
            )}
            <h2 className="home-page-h2">New releases</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel movies={newReleases.slice(0, 24)} />
            )}
            <h2 className="home-page-h2">Staff picks</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel
                    movies={getStaffPicks(movieData, staffMovieRecs)}
                />
            )}
        </article>
    );
};

export default HomePage;
