import "./NavbarSearch.css";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiFilmProjector } from "react-icons/gi";
import { useRecoilState, useRecoilValue } from "recoil";
import {
    displayCountAtom,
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
    const displayCount = useRecoilValue(displayCountAtom);

    useEffect(() => {
        sessionStorage.setItem("filter", genreFilter);
    }, [genreFilter]);

    useEffect(() => {
        sessionStorage.setItem("sort", movieSort);
    }, [movieSort]);

    useEffect(() => {
        sessionStorage.setItem("displayCount", displayCount);
    }, [displayCount]);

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
        >
            <Container fluid>
                <Navbar.Brand as={NavLink} to="/" className="logo">
                    <section className="d-flex align-items-center">
                        <GiFilmProjector aria-hidden="true" />
                        <a aria-label="Home page" className="white ms-2">
                            FullScreen
                        </a>
                    </section>
                </Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/Favorites">
                        <section className="d-flex align-items-center">
                            <a className="grey ms-2">Favorites</a>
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
                            placeholder="Search"
                            className="me-2"
                            aria-label="Search"
                            value={searchString}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <NavLink to={"/search/"}>
                            <Button variant="outline-success">Search</Button>
                        </NavLink>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavbarSearch;
