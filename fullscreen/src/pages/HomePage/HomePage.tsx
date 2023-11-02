// External Imports
import { useNavigate } from "react-router-dom";
import { useSetRecoilState } from "recoil";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Internal Imports
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ControlledCarousel from "../../components/FilmCardCarousel/FilmCardCarousel";
import { errorState } from "../../recoil/atoms/errorState";
import {
    mapSortOptionToSortArray,
    staffMovieRecs,
} from "../../utilities/staticCode";
import VideoCarousel from "../../components/VideoCarousel/VideoCarousel";

// CSS/Style Imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";
import { useQuery } from "@apollo/client";
import {
    GET_MOVIES_MATCHING_TITLES,
    GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
} from "../../graphql/movies/movieQueries";

/**
 * HomePage component that displays different sections of movies:
 * - Top rated movies
 * - New releases
 * - Staff picks
 *
 * @returns JSX.Element - The rendered component.
 */
const HomePage = () => {
    const navigate = useNavigate();
    const setError = useSetRecoilState(errorState);

    const {
        data: topRatedMoviesData,
        loading: loading1,
        error: error1,
    } = useQuery(GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING, {
        variables: {
            substring: "",
            sortParam: mapSortOptionToSortArray("Ranking High-Low"),
            genre: "",
            displayCount: 24,
        },
    });

    const {
        data: newReleasesData,
        loading: loading2,
        error: error2,
    } = useQuery(GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING, {
        variables: {
            substring: "",
            sortParam: mapSortOptionToSortArray("Year New-Old"),
            genre: "",
            displayCount: 24,
        },
    });

    const {
        data: staffPicksData,
        loading: loading3,
        error: error3,
    } = useQuery(GET_MOVIES_MATCHING_TITLES, {
        variables: {
            titles: staffMovieRecs,
        },
    });

    // Show error message(s) from querying the database should they happen
    if (error1 || error2 || error3) {
        let errorMessage = "An error occurred: ";

        if (error1) {
            errorMessage += error1;
        } else if (error2) {
            errorMessage += error2;
        } else if (error3) {
            errorMessage += error3;
        }

        console.log(errorMessage);
        setError("Home page movies could not load.");
        navigate("/error");
    }

    /**
     * Render the HomePage component:
     * - Display a different section for each movie category: Top rated, New releases, Staff picks.
     * - If the data is still being fetched, display a loading spinner.
     * - Once data is fetched, display a carousel of movies for each section.
     */

    return (
        <>
            <header role="banner" id="main">
                <Col className="title-col">
                    <h1 className="header-text">Welcome to Fullscreen!</h1>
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
            </header>
            <main>
                <h2 className="home-page-h2">Top rated movies</h2>
                {loading1 ? (
                    <LoadingSpinner />
                ) : (
                    <ControlledCarousel
                        movies={topRatedMoviesData.searchMoviesBySubstring}
                    />
                )}
                <h2 className="home-page-h2">New releases</h2>
                {loading2 ? (
                    <LoadingSpinner />
                ) : (
                    <ControlledCarousel
                        movies={newReleasesData.searchMoviesBySubstring}
                    />
                )}
                <h2 className="home-page-h2">Staff picks</h2>
                {loading3 ? (
                    <LoadingSpinner />
                ) : (
                    <ControlledCarousel
                        movies={staffPicksData.searchMoviesByTitles}
                    />
                )}
            </main>
        </>
    );
};

export default HomePage;
