// External imports
import { useState, useEffect } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import { useMutation } from "@apollo/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import Button from "react-bootstrap/Button";

// Internal imports
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import { userState } from "../../recoil/atoms/userState";
import {
    ADD_MOVIE_TO_FAVORITE_LIST,
    REMOVE_MOVIE_FROM_FAVORITE_LIST,
} from "../../graphql/favorites/favoritesQueries";
import { Movie } from "../../types/MovieTypes";

// CSS/Style Imports
import "./FavoriteButton.css";

interface FavoriteButtonProps {
    movieId: string;
}

/**
 * FavoriteButton Component
 *
 * A button that allows users to mark a movie as favorite.
 *
 * @component
 * @param {Object} props - The props for the component.
 * @param {string} props.movieId - The unique identifier of the movie associated with the button.
 * @returns {JSX.Element} The rendered FavoriteButton component.
 */
const FavoriteButton = ({ movieId }: FavoriteButtonProps) => {
    const userId = useRecoilValue(userState);
    const [favoriteMovieIds, setFavoriteMovieIds] = useRecoilState(
        favoriteMovieIdsState
    );
    // Local state to track if the movie is a favorite
    const [isFavorite, setIsFavorite] = useState(
        favoriteMovieIds.includes(movieId)
    );

    // Update isFavorite whenever favoriteMovieIds changes
    useEffect(() => {
        setIsFavorite(favoriteMovieIds.includes(movieId));
    }, [favoriteMovieIds, movieId]);

    // Mutation to add movie to favorites
    const [addMovieToFavorites] = useMutation(ADD_MOVIE_TO_FAVORITE_LIST, {
        variables: { movieId, userId },
        onError: (error) => {
            console.log("Error on add mutation", error);
        },
        onCompleted: (data) => {
            // Update Recoil state with the new list of favorite movies
            const movies: Movie[] = data.addMovieToFavoriteList.movies;
            setFavoriteMovieIds(movies.map((movie) => movie._id));
        },
    });

    // Mutation to remove movie from favorites
    const [removeMovieFromFavorites] = useMutation(
        REMOVE_MOVIE_FROM_FAVORITE_LIST,
        {
            variables: { userId, movieId },
            onError: (error) => {
                console.log("Error on remove mutation", error);
            },
            onCompleted: (data) => {
                const movies: Movie[] = data.removeMovieFromFavoriteList.movies;
                setFavoriteMovieIds(movies.map((movie) => movie._id));
            },
        }
    );

    const toggleFavorite = () => {
        if (isFavorite) {
            removeMovieFromFavorites();
        } else {
            addMovieToFavorites();
        }
    };

    return (
        <Button
            onClick={toggleFavorite}
            data-test={`favorite-button ${
                isFavorite ? "clicked" : "not-clicked"
            }`}
            className={`heart-button ${
                isFavorite ? "favorite" : "not-favorite"
            }`}
            variant="outline-secondary"
            aria-label="FavoriteButton"
        >
            <FontAwesomeIcon className="icon" icon={solidHeart} />
        </Button>
    );
};

export default FavoriteButton;
