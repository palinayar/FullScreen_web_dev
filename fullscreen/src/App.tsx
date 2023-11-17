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
import MoviePage from "./pages/MoviePage/MoviePage";
import HomePage from "./pages/HomePage/HomePage";
import NavbarSearch from "./components/Navbar/NavbarSearch";
import SearchPage from "./pages/SearchPage/SearchPage";
import { favoriteMovieIdsState } from "./recoil/atoms/favoriteState";
import { testUser } from "./utilities/staticCode";

// CSS imports
import "./App.css";
import Footer from "./components/Footer/footer";
import { Movie } from "./types/MovieTypes";

function App() {
    let userId = null;
    const [user, setUser] = useRecoilState(userState);
    const [favoriteMovieIds, setFavoriteMovieIds] = useRecoilState(
        favoriteMovieIdsState
    );

    if (!user) {
        const userInStorage = localStorage.getItem("userId");
        userId = userInStorage ? JSON.parse(userInStorage) : null;
        setUser(userId);
    } else {
        userId = user;
    }

    const [createUser, { loading: userLoading, error: userError }] =
        useMutation(CREATE_USER);

    if (!userId && !userLoading && !userError) {
        createUser({ variables: { input: testUser } })
            .then((response) => {
                if (response.data && response.data.createUser) {
                    const newUserId = response.data.createUser._id;
                    setUser(newUserId);
                    localStorage.setItem("userId", JSON.stringify(newUserId));
                } else {
                    console.log("No data returned from createUser mutation");
                }
            })
            .catch((mutationError) => {
                console.error(
                    "Cannot create user due to error:",
                    mutationError
                );
            });
    }

    const { data, loading, error } = useQuery(GET_FAVORITE_MOVIES, {
        variables: { userId },
        skip: userId === "",
    });

    useEffect(() => {
        if (!loading && !userLoading && !userError && !error && data) {
            if (data.user.favoriteList) {
                const movies: Movie[] = data.user.favoriteList.movies;
                const movieIds = movies.map(
                    (movie: { _id: string }) => movie._id
                );
                setFavoriteMovieIds(movieIds);
                console.log("Got favorite movies:", favoriteMovieIds);
            }
        }
    }, [userId, data, loading, error]);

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
                    <Route path="/movies/:id" element={<MoviePage />} />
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
