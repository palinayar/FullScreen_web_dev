import "./App.css";
import useReadCSV from "./parse/csvParser";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import SearchPage from "./pages/SearchPage/SearchPage";
//import FilmPage from "./pages/FilmPage/FilmPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import NavbarSearch from "./components/Navbar/NavbarSearch";
import { RecoilRoot } from "recoil";
import FilmPage from "./pages/FilmPage/FilmPage";

function App() {
    const csvData = useReadCSV();

    return (
        <>
            <RecoilRoot>
                {csvData && csvData.length != 0 && (
                    <Router>
                        <NavbarSearch />
                        <Routes>
                            <Route
                                path="/"
                                element={
                                    <HomePage
                                        movieData={csvData.slice(0, 24)}
                                    />
                                }
                            />
                            <Route path="/search" element={<SearchPage />} />
                                path="/search"
                            <Route
                                element={<SearchPage movieData={csvData} />}
                                path="/movies/:Series_Title"
                            />
                            <Route
                                path="/movies/:Series_Title"
                                element={<FilmPage csvData={csvData} />}
                            />
                        </Routes>
                    </Router>
                )}
            </RecoilRoot>
        </>
    );
}

export default App;
