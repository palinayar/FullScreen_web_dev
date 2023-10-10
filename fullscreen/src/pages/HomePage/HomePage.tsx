import ControlledCarousel from "../../components/FilmCardCarousel/FilmCardCarousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";
import { useNavigate } from "react-router-dom";
import { errorState } from "../../recoil/atoms/errorState";
import { useSetRecoilState } from "recoil";
import { useEffect } from "react";

interface HomePageProps {
    movieData: Movie[];
    isFetching: boolean;
}

const HomePage = ({ movieData, isFetching }: HomePageProps) => {
    const navigate = useNavigate();
    const setError = useSetRecoilState(errorState);

    useEffect(() => {
        if (!isFetching && movieData.length === 0) {
            setError("Cannot load movies");
            navigate("/error");
        }
    }, [movieData, setError, navigate, isFetching]);

    return (
        <article>
            <h2>Top rated movies</h2>
            {isFetching ? (
                <p>Loading movies...</p>
            ) : (
                <ControlledCarousel movies={movieData} />
            )}
            <h2>New releases</h2>
            {isFetching ? (
                <p>Loading movies...</p>
            ) : (
                <ControlledCarousel movies={movieData} />
            )}
            <h2>Staff picks</h2>
            {isFetching ? (
                <p>Loading movies...</p>
            ) : (
                <ControlledCarousel movies={movieData} />
            )}
        </article>
    );
};

export default HomePage;
