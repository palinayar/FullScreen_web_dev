// External Imports
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSetRecoilState } from "recoil";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useQuery } from "@apollo/client";

// Internal Imports
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ControlledCarousel from "../../components/MovieCardCarousel/MovieCardCarousel";
import { errorState } from "../../recoil/atoms/errorState";
import {
    mapSortOptionToSortArray,
    staffMovieRecs,
} from "../../utilities/staticCode";
import VideoCarousel from "../../components/VideoCarousel/VideoCarousel";
import {
    GET_MOVIES_MATCHING_TITLES,
    GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
} from "../../graphql/movies/movieQueries";

// CSS/Style Imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";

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

    const isLoading = loading1 || loading2 || loading3;
    const error = error1 || error2 || error3;
    // Show error message(s) from querying the database should they happen
    useEffect(() => {
        if (error) {
            console.log("An error occurred:", error);
            setError("An error occurred while loading the page.");
            navigate("/error");
        }
    }, [error, setError, navigate]);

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
                    <h1 data-test="home-heading" className="header-text">
                        Welcome to FullScreen!
                    </h1>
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
                <h2 data-test="carousel-headings" className="home-page-h2">
                    Top Rated Movies
                </h2>
                {isLoading ? (
                    <LoadingSpinner />
                ) : (
                    <ControlledCarousel
                        movies={topRatedMoviesData.searchMoviesBySubstring}
                    />
                )}
                <h2 data-test="carousel-headings" className="home-page-h2">
                    New Releases
                </h2>
                {isLoading ? (
                    <LoadingSpinner />
                ) : (
                    <ControlledCarousel
                        movies={newReleasesData.searchMoviesBySubstring}
                    />
                )}
                <h2 data-test="carousel-headings" className="home-page-h2">
                    Staff Picks
                </h2>
                {isLoading ? (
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
