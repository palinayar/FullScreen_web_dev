import ControlledCarousel from "../../components/FilmCardCarousel/FilmCardCarousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";
import { useNavigate } from "react-router-dom";
import { errorState } from "../../recoil/atoms/errorState";
import { useSetRecoilState } from "recoil";
import { useEffect } from "react";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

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

    const staffPicks = movieData.filter(
        (movie) =>
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("the muppet christmas carol".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("forrest gump".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("rain man".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("coco".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("interstellar".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("wall·e".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("about time".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("ratatouille".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("hidden figures".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("little women".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("wreck-it ralph".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("the imitation game".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes(
                        "the perks of being a wallflower".toLowerCase()
                    )) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("tangled".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes(
                        "the nightmare before christmas".toLowerCase()
                    )) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("knives out".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("lego batman".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("little miss sunshine".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("get out".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title.toLowerCase().includes("coraline".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("avengers: infinity war".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("the lion king".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("spotlight".toLowerCase())) ||
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes("thor: ragnarok".toLowerCase()))
    );

    const sortTheseMovies = [...movieData];
    const newReleases = sortTheseMovies.sort((a, b) =>
        a.releaseYear > b.releaseYear ? -1 : 1
    );

    console.log(staffPicks);

    return (
        <article>
            <h2>Top rated movies</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel movies={movieData.slice(0, 24)} />
            )}
            <h2>New releases</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel movies={newReleases.slice(0, 24)} />
            )}
            <h2>Staff picks</h2>
            {isFetching ? (
                <LoadingSpinner />
            ) : (
                <ControlledCarousel movies={staffPicks} />
            )}
        </article>
    );
};

export default HomePage;
