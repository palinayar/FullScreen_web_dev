import React from "react";
import { useRecoilValue } from "recoil";
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

interface FavoritesPageProps {
    movies: Movie[];
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ movies }) => {
    // Fetching the favoriteMovieIds from the recoil state
    const favoriteMovieIds = useRecoilValue(favoriteMovieIdsState);

    // Extracting the movies that have an ID in favoriteMovieIds
    const favoriteMovies = movies.filter((movie) =>
        favoriteMovieIds.includes(movie.title)
    );

    return (
        <Container fluid>
            <Row>
                <Col>
                    <h1>Your Favorite Movies</h1>
                </Col>
            </Row>
            {favoriteMovies.length === 0 ? (
                <Row>
                    <Col>
                        <p>No favorite movies selected.</p>
                    </Col>
                </Row>
            ) : (
                favoriteMovies.map((movie) => (
                    <Row key={movie.title}>
                        <Col xs={4}>
                            <img
                                src={movie.posterLink}
                                alt="No poster available"
                                style={{ width: "100%", height: "auto" }}
                            />
                        </Col>
                        <Col xs={8}>
                            <h2>{movie.title}</h2>
                            <p>Directed by: {movie.director}</p>
                            <p>Released in: {movie.releaseYear}</p>
                            <p>Runtime: {movie.runtime} minutes</p>
                            <p>Rating: {movie.rating} / 10</p>
                            <p>{movie.summary}</p>
                        </Col>
                    </Row>
                ))
            )}
        </Container>
    );
};

export default FavoritesPage;
