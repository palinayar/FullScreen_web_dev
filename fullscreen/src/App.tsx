import "./App.css";
import useReadCSV from "./parse/csvParser";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import SearchPage from "./pages/SearchPage/SearchPage";
import FilmPage from "./pages/FilmPage/FilmPage";

function App() {
    const csvData = useReadCSV();

    return (
        <>
            {csvData && csvData.length != 0 && (
                <article>
                    <Router>
                        <Routes>
                            <Route
                                path=""
                                element={
                                    <HomePage
                                        movieData={csvData.slice(0, 24)}
                                    />
                                }
                            ></Route>
                            <Route
                                path="/search/"
                                element={<SearchPage />}
                            ></Route>
                            <Route
                                path="/movies/:id/"
                                element={<FilmPage />}
                            ></Route>
                        </Routes>
                    </Router>
                </article>
            )}
        </>
    );
}

export default App;
