// External imports
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Table from "react-bootstrap/Table";

// Internal imports
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import { Movie } from "../../types/MovieTypes";

// CSS/Style imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./FilmPage.css";

interface FilmPageProps {
    csvData: Movie[];
}

/**
 * FilmPage component which displays detailed information about a specific movie.
 *
 * The movie is identified based on the title and release year extracted from the URL pathname.
 *
 * @param {Movie[]} csvData - Array containing movie data.
 * @returns JSX.Element - Rendered component with movie details or a not found message.
 */
const FilmPage: React.FC<FilmPageProps> = ({ csvData }: FilmPageProps) => {
    /**
     * Extract movie title and release year from the URL pathname.
     * This is a workaround until database queries can be implemented.
     */
    const pathnameParts = window.location.pathname.split("/");
    const movieTitle = decodeURIComponent(
        pathnameParts[pathnameParts.length - 2].replace(/\+/g, " ")
    ).replace(/%3F/g, "?");
    const movieReleaseYear = parseInt(pathnameParts[pathnameParts.length - 1]);

    /* Find the right movie in csvData based on title and release year */
    const movie = csvData.find(
        (movie) =>
            movie.title === movieTitle && movie.releaseYear === movieReleaseYear
    );

    if (!movie) {
        return <h2 className="movie-not-found">Movie not found</h2>;
    }

    return (
        <article className="without-app-style">
            <Container fluid>
                <Row className="content-row">
                    <Col xs={4}>
                        <Image
                            src={movie.posterLink}
                            alt="No picture found"
                            thumbnail
                            style={{ width: "100%", height: "auto" }}
                        />
                    </Col>
                    <Col xs={6} className="content-container">
                        <Row>
                            <Col xs={11}>
                                <h2 className="title-align">{movie.title}</h2>{" "}
                            </Col>
                            <Col xs={1} className="fav-button-column">
                                <FavoriteButton movieId={movie.title} />
                            </Col>
                        </Row>
                        <Row className="content-row">
                            <Table variant="dark" responsive>
                                <tbody className="text-color">
                                    <tr>
                                        <td>Director:</td>
                                        <td>{movie.director}</td>
                                    </tr>
                                    <tr>
                                        <td>Release Year:</td>
                                        <td>{movie.releaseYear}</td>
                                    </tr>
                                    <tr>
                                        <td>Runtime:</td>
                                        <td>{movie.runtime}</td>
                                    </tr>
                                    <tr>
                                        <td>Rating:</td>
                                        <td>{movie.rating} / 10</td>
                                    </tr>
                                    <tr>
                                        <td>Stars:</td>
                                        <td>
                                            {movie.star1}
                                            <br />
                                            {movie.star2}
                                            <br />
                                            {movie.star3}
                                            <br />
                                            {movie.star4}
                                        </td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Row>
                        <Row className="content-row">
                            <p className="text-color">{movie.summary}</p>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </article>
    );
};

export default FilmPage;
