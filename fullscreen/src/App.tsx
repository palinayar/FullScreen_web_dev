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
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import CreateProfile from "./pages/CreateProfile/CreateProfile";

function App() {
    //Henter data fra csvParser.tsx
    //Dette er midlertidig, skal hente fra database når den implementeres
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
                </Router>
            </RecoilRoot>
        </>
    );
}

export default App;
