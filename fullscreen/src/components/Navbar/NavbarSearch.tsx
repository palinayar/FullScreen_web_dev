// External imports
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiFilmProjector } from "react-icons/gi";
import { useRecoilState, useRecoilValue } from "recoil";

// Internal imports
import {
    genreFilterAtom,
    movieSortAtom,
    searchQueryAtom,
} from "../../recoil/atoms/searchState";

// CSS imports
import "./NavbarSearch.css";

/**
 * NavbarSearch Component
 *
 * A navigation bar with search functionality for the application.
 *
 * @component
 * @returns The rendered NavbarSearch component.
 */
const NavbarSearch = () => {
    // Uses Recoil to store the search query, so that the value can be used by other components
    const [searchString, setSearch] = useRecoilState(searchQueryAtom);
    const genreFilter = useRecoilValue(genreFilterAtom);
    const movieSort = useRecoilValue(movieSortAtom);

    useEffect(() => {
        sessionStorage.setItem("filter", genreFilter);
    }, [genreFilter]);

    useEffect(() => {
        sessionStorage.setItem("sort", movieSort);
    }, [movieSort]);

    useEffect(() => {
        sessionStorage.setItem("search", searchString);
    }, [searchString]);

    // Used to change the URL, so that React Router knows what page to render
    const navigate = useNavigate();

    /**
     * When the users hits enter, it will navigate to the search page.
     */
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/search");
    };

    return (
        <Navbar
            expand="md"
            data-bs-theme="dark"
            className="sticky-top style-navbar"
            data-test="search-bar"
        >
            <Container fluid>
                <Navbar.Brand
                    as={NavLink}
                    to="/"
                    className="logo"
                    data-test="home-page-button"
                >
                    <section className="d-flex align-items-center">
                        <GiFilmProjector aria-hidden="true" />
                        <section aria-label="Home page" className="white ms-2">
                            FullScreen
                        </section>
                    </section>
                </Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link
                        as={NavLink}
                        to="/favorites"
                        data-test="favorite-page-button"
                    >
                        <section className="d-flex align-items-center">
                            <section className="grey ms-2">Favorites</section>
                        </section>
                    </Nav.Link>
                </Nav>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Form
                        className="d-flex align-search"
                        onSubmit={handleSearch}
                    >
                        <Form.Control
                            type="search"
                            placeholder="Search for title, actor, director or release year"
                            className="me-2"
                            data-test="search-input"
                            aria-label="Search"
                            value={searchString}
                            onChange={(e) =>
                                setSearch(e.target.value.trimStart())
                            }
                        />
                        <NavLink to={"/search/"} data-test="search-button">
                            <Button variant="outline-success">Search</Button>
                        </NavLink>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavbarSearch;
