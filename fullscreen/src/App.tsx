// External libraries
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRecoilState } from "recoil";
import { userState } from "./recoil/atoms/userState";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "./graphql/users/userQueries";
import { useEffect } from "react";

// Component imports
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import FilmPage from "./pages/FilmPage/FilmPage";
import HomePage from "./pages/HomePage/HomePage";
import NavbarSearch from "./components/Navbar/NavbarSearch";
import SearchPage from "./pages/SearchPage/SearchPage";

// CSS imports
import "./App.css";
import Footer from "./components/Footer/footer";

function App() {
    const [userId, setUser] = useRecoilState(userState);
    const [createUser, { loading, error }] = useMutation(CREATE_USER);

    useEffect(() => {
        if (userId || loading || error) {
            return;
        }
        createUser()
            .then((response) => {
                const newUser = response.data.createUser;
                console.log("Created new user:", newUser);
                const newUserId = newUser._id.toString();
                setUser(newUserId);
            })
            .catch((mutationError) => {
                console.log("Cant create user due to error:", mutationError);
            });
    }, [userId, createUser, setUser, loading, error]);

    return (
        <>
            <Router>
                <section role="complementary">
                    <a href="#main" className="skip">
                        Skip to main content
                    </a>
                </section>
                <NavbarSearch />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/movies/:id" element={<FilmPage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/error" element={<ErrorPage />} />
                    <Route path="*" element={<HomePage />} />
                </Routes>
                <br></br>
                <br></br>
                <br></br>
                <Footer aria-label="footer"></Footer>
            </Router>
        </>
    );
}

export default App;
