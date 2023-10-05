import ControlledCarousel from "../../components/FilmCardCarousel/FilmCardCarousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css";

interface HomePageProps {
    movieData: Movie[];
}
const HomePage = ({ movieData }: HomePageProps) => {
    return (
        <article>
            <h2>Top rated movies</h2>
            <ControlledCarousel movies={movieData} />
            <h2>New releases</h2>
            <ControlledCarousel movies={movieData} />
            <h2>Staff picks</h2>
            <ControlledCarousel movies={movieData} />
        </article>
    );
};

export default HomePage;
