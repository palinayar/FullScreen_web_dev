// External libraries
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RecoilRoot } from "recoil";
import "bootstrap/dist/css/bootstrap.min.css";

// Component imports
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import FilmPage from "./pages/FilmPage/FilmPage";
import HomePage from "./pages/HomePage/HomePage";
import NavbarSearch from "./components/Navbar/NavbarSearch";
import SearchPage from "./pages/SearchPage/SearchPage";

// Utility imports
import useReadCSV from "./parse/csvParser";

// CSS imports
import "./App.css";
import Footer from "./components/Footer/footer";

function App() {
    const { movieData } = useReadCSV();

    return (
        <>
            <RecoilRoot>
                <Router>
                    <a href="#main" className="skip">
                        Skip to main content
                    </a>
                    <NavbarSearch />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/search" element={<SearchPage />} />
                        <Route path="/movies/:id" element={<FilmPage />} />
                        <Route
                            path="/favorites"
                            element={<FavoritesPage movieData={movieData} />}
                        />
                        <Route path="/error" element={<ErrorPage />} />
                    </Routes>
                    <br></br>
                    <br></br>
                    <br></br>
                    <Footer aria-label="footer"></Footer>
                </Router>
            </RecoilRoot>
        </>
    );
}

export default App;
