// External libraries
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RecoilRoot } from "recoil";
import "bootstrap/dist/css/bootstrap.min.css";

// Component imports
import CreateProfile from "./pages/CreateProfile/CreateProfile";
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
    const { movieData, loading } = useReadCSV();

    return (
        <>
            <RecoilRoot>
                <Router>
                    <NavbarSearch />
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <HomePage
                                    movieData={movieData}
                                    isFetching={loading}
                                />
                            }
                        />
                        <Route
                            path="/search"
                            element={<SearchPage movieData={movieData} />}
                        />
                        <Route
                            path="/movies/:Series_Title/:Released_Year"
                            element={<FilmPage csvData={movieData} />}
                        />
                        <Route
                            path="/favorites"
                            element={<FavoritesPage movieData={movieData} />}
                        />
                        <Route
                            path="/create-profile"
                            element={<CreateProfile />}
                        />
                        <Route path="/error" element={<ErrorPage />} />
                    </Routes>
                    <br></br>
                    <br></br>
                    <br></br>
                    <Footer></Footer>
                </Router>
            </RecoilRoot>
        </>
    );
}

export default App;
