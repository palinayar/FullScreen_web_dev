import { useState, useEffect } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import Button from "react-bootstrap/Button";
import { useMutation } from "@apollo/client";
import {
    ADD_MOVIE_TO_FAVORITE_LIST,
    REMOVE_MOVIE_FROM_FAVORITE_LIST,
} from "../../graphql/favorites/favoritesQueries";
import { RawMovieData } from "../../types/MovieTypes";

import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
import { userState } from "../../recoil/atoms/userState";
import "./FavoriteButton.css";

interface FavoriteButtonProps {
    movieId: string;
}

/**
 * FavoriteButton Component
 *
 * A button that allows users to mark a movie as favorite.
 */
const FavoriteButton = ({ movieId }: FavoriteButtonProps) => {
    const userIdString = useRecoilValue(userState);

    console.log("userIdString", userIdString);
    const userId = userIdString ? JSON.parse(userIdString) : null;

    const [favoriteMovieIds, setFavoriteMovieIds] = useRecoilState(
        favoriteMovieIdsState
    );

    const [addMovieToFavorites] = useMutation(ADD_MOVIE_TO_FAVORITE_LIST, {
        variables: { movieId, userId },
        onError: (error) => {
            console.log("Error on add mutation", error);
        },
        onCompleted: (data) => {
            // Update Recoil state with the new list of favorite movies
            const movies: RawMovieData[] = data.addMovieToFavoriteList.movies;
            setFavoriteMovieIds(movies.map((movie) => movie._id));
        },
    });

    const [removeMovieFromFavorites] = useMutation(
        REMOVE_MOVIE_FROM_FAVORITE_LIST,
        {
            variables: { userId, movieId },
            onError: (error) => {
                console.log("Error on remove mutation", error);
            },
            onCompleted: (data) => {
                // Update Recoil state with the new list of favorite movies
                const movies: RawMovieData[] =
                    data.removeMovieFromFavoriteList.movies;
                setFavoriteMovieIds(movies.map((movie) => movie._id));
            },
        }
    );

    const [isFavorite, setIsFavorite] = useState(
        favoriteMovieIds.includes(movieId)
    );

    useEffect(() => {
        setIsFavorite(favoriteMovieIds.includes(movieId));
    }, [favoriteMovieIds, movieId]);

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
            data-test="favorite-button"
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
