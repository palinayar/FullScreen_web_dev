import { useState, useEffect } from "react";
import { useRecoilState } from "recoil";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import Button from "react-bootstrap/Button";

import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteState";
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
    const [favoriteMovieIds, setFavoriteMovieIds] = useRecoilState(
        favoriteMovieIdsState
    );
    const [isFavorite, setIsFavorite] = useState(
        favoriteMovieIds.includes(movieId)
    );

    useEffect(() => {
        setIsFavorite(favoriteMovieIds.includes(movieId));
    }, [favoriteMovieIds, movieId]);

    /**
     * Toggle a movie's favorite status and update global state.
     */
    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
        if (isFavorite) {
            setFavoriteMovieIds(
                favoriteMovieIds.filter((id) => id !== movieId)
            );
        } else {
            setFavoriteMovieIds([...favoriteMovieIds, movieId]);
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
