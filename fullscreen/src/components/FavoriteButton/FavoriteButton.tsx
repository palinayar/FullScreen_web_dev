import { useState, useEffect } from "react";
import { useRecoilState } from "recoil";
import { favoriteMovieIdsState } from "../../recoil/atoms/favoriteAtoms";
import Button from "react-bootstrap/Button";
import "./FavoriteButton.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";

interface FavoriteButtonProps {
    //Benytter oss av string til vi henter det fra en database som gir oss en unik id
    movieId: string;
}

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

    useEffect(() => {
        localStorage.setItem(
            "favoriteMovies",
            JSON.stringify(favoriteMovieIds)
        );
    }, [favoriteMovieIds]);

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
            className={`heart-button ${
                isFavorite ? "favorite" : "not-favorite"
            }`}
            variant="outline-secondary"
        >
            <FontAwesomeIcon className="icon" icon={solidHeart} />
        </Button>
    );
};

export default FavoriteButton;
