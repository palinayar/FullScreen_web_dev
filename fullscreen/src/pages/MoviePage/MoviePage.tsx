// External imports
import React, { useEffect } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Table from "react-bootstrap/Table";
import { useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { useSetRecoilState } from "recoil";

// Internal imports
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import { Movie } from "../../types/MovieTypes";
import { GET_MOVIE_BY_ID } from "../../graphql/movies/movieQueries";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { errorState } from "../../recoil/atoms/errorState";

// CSS/Style imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./MoviePage.css";

/**
 * MoviePage which displays detailed information about a specific movie.
 *
 * The movie is identified based on the title and release year extracted from the URL pathname.
 *
 * @returns JSX.Element - Rendered page with movie details or a not found message.
 */
const MoviePage: React.FC = () => {
    //Extract movie id from the URL pathname.
    const pathnameParts = window.location.pathname.split("/");
    const idIndex = pathnameParts.indexOf("movies");
    const movieId = pathnameParts[idIndex + 1];
    const navigate = useNavigate();
    const setError = useSetRecoilState(errorState);

    const { data, loading, error } = useQuery(GET_MOVIE_BY_ID, {
        variables: {
            id: movieId,
        },
    });

    useEffect(() => {
        if (error) {
            console.log("An error occurred:", error);
            setError(error.message);
            navigate("/error");
        }
    }, [error, setError, navigate]);

    if (loading) {
        return (
            <main>
                <LoadingSpinner />
            </main>
        );
    }

    if (data) {
        const movie: Movie = data.getMovie;

        return (
            <main id="main" className="without-app-style">
                <Container fluid>
                    <Row className="content-row" data-test="content-info">
                        <Col xs={4}>
                            <Image
                                src={movie.Poster_Link}
                                alt={"Poster for movie ${movie.Series_Title}"}
                                thumbnail
                                style={{ width: "100%", height: "auto" }}
                            />
                        </Col>
                        <Col xs={6} className="content-container">
                            <Row>
                                <Col xs={11}>
                                    <h1 className="title-align">
                                        {movie.Series_Title}
                                    </h1>{" "}
                                </Col>
                                <Col xs={1} className="fav-button-column">
                                    <FavoriteButton movieId={movie._id} />
                                </Col>
                            </Row>
                            <Row className="content-row">
                                <Table variant="dark" responsive>
                                    <tbody className="text-color">
                                        <tr>
                                            <td>Director:</td>
                                            <td>{movie.Director}</td>
                                        </tr>
                                        <tr>
                                            <td>Release Year:</td>
                                            <td>{movie.Released_Year}</td>
                                        </tr>
                                        <tr>
                                            <td>Runtime:</td>
                                            <td>{movie.Runtime}</td>
                                        </tr>
                                        <tr>
                                            <td>Rating:</td>
                                            <td>{movie.IMDB_Rating} / 10</td>
                                        </tr>
                                        <tr>
                                            <td>Genres:</td>
                                            <td>{movie.Genre}</td>
                                        </tr>
                                        <tr>
                                            <td>Stars:</td>
                                            <td>
                                                {movie.Star1}
                                                <br />
                                                {movie.Star2}
                                                <br />
                                                {movie.Star3}
                                                <br />
                                                {movie.Star4}
                                            </td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </Row>
                            <Row className="content-row">
                                <p className="text-color">{movie.Overview}</p>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </main>
        );
    }
};

export default MoviePage;
