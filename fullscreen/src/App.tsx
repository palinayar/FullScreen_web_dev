// External libraries
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRecoilState } from "recoil";
import { userState } from "./recoil/atoms/userState";
import { useMutation, useQuery } from "@apollo/client";
import { CREATE_USER } from "./graphql/users/userQueries";
import { GET_FAVORITE_MOVIES } from "./graphql/favorites/favoritesQueries";
import { useEffect } from "react";

// Component imports
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import FilmPage from "./pages/FilmPage/FilmPage";
import HomePage from "./pages/HomePage/HomePage";
import NavbarSearch from "./components/Navbar/NavbarSearch";
import SearchPage from "./pages/SearchPage/SearchPage";
import { favoriteMovieIdsState } from "./recoil/atoms/favoriteState";
import { testUser } from "./utilities/staticCode";

// CSS imports
import "./App.css";
import Footer from "./components/Footer/footer";
import { RawMovieData } from "./types/MovieTypes";

function App() {
    const [userId, setUser] = useRecoilState(userState);
    const parsedUserId = userId ? JSON.parse(userId) : null;

    const [createUser, { loading: userLoading, error: userError }] =
        useMutation(CREATE_USER);

    const [favoriteMovieIds, setFavoriteMovieIds] = useRecoilState(
        favoriteMovieIdsState
    );
    const doQuery = favoriteMovieIds.length > 0;

    useEffect(() => {
        if (!userId && !userLoading && !userError) {
            createUser({ variables: { input: testUser } })
                .then((response) => {
                    if (response.data && response.data.createUser) {
                        console.log(
                            "Created new user:",
                            response.data.createUser
                        );
                        const newUserId = response.data.createUser._id;
                        setUser(newUserId);
                    } else {
                        console.log(
                            "No data returned from createUser mutation"
                        );
                    }
                })
                .catch((mutationError) => {
                    console.error(
                        "Cannot create user due to error:",
                        mutationError
                    );
                });
        }
    }, [createUser, setUser, userId, userLoading, userError]);

    const {
        data,
        loading: favLoading,
        error: favError,
    } = useQuery(GET_FAVORITE_MOVIES, {
        skip: !doQuery && parsedUserId === null,
        variables: { userId: parsedUserId },
    });

    useEffect(() => {
        if (data && !favLoading && !favError) {
            const favoriteMovies: RawMovieData[] =
                data.user.favoriteList.movies;
            const favoriteMovieIds = favoriteMovies.map((movie) => movie._id);
            setFavoriteMovieIds(favoriteMovieIds);
        }
    }, [favLoading, favError, data, setFavoriteMovieIds]);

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
