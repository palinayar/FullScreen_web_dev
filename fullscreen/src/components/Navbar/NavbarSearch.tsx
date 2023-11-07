import "./NavbarSearch.css";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiFilmProjector } from "react-icons/gi";
import { useRecoilState, useRecoilValue } from "recoil";
import {
    genreFilterAtom,
    movieSortAtom,
    searchQueryAtom,
} from "../../recoil/atoms/searchState";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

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

    /* const isSignedInValue = localStorage.getItem("isSignedIn");
    const isSignedIn = isSignedInValue ? JSON.parse(isSignedInValue) : false; */

    /*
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
                        <div aria-label="Home page" className="white ms-2">
                            FullScreen
                        </div>
                    </section>
                </Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link
                        as={NavLink}
                        to="/Favorites"
                        data-test="favorite-page-button"
                    >
                        <section className="d-flex align-items-center">
                            <div className="grey ms-2">Favorites</div>
                        </section>
                    </Nav.Link>
                </Nav>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Form
                        className="d-flex alignSearch"
                        onSubmit={handleSearch}
                    >
                        <Form.Control
                            type="search"
                            placeholder="Search for title, actor, director or release year"
                            className="me-2"
                            data-test="search-input"
                            aria-label="Search"
                            value={searchString}
                            onChange={(e) => setSearch(e.target.value)}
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
