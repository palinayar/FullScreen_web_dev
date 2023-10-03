import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import FilmCard from "./components/FilmCard/FilmCard";
import useReadCSV from "./parse/csvParser";

function App() {
    const csvData = useReadCSV();

    return (
        <>
            <article>
                <Navbar />
                <FilmCard />
            </article>
        </>
    );
}

export default App;
