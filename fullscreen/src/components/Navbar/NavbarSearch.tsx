//import { useState } from "react";
import "./NavbarSearch.css";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiFilmProjector } from "react-icons/gi";
import { useRecoilState } from "recoil";
import { searchQueryAtom } from "../../recoil/atoms/searchState";
import { NavLink, useNavigate } from "react-router-dom";
import SignInPopup from "../SignInPopup/SignInPopup";

/* get the input from search and send it to SearchPage in folder pages */
/*interface SearchProps {
    search: string;
    setSearch: (search: string) => void;
}*/

const NavbarSearch = () => {
    /*Uses Recoil to store the search query, so that the value can be used by other components*/
    const [search, setSearch] = useRecoilState(searchQueryAtom);

    /* Used to change the URL, so that React Router knows what page to render*/
    const navigate = useNavigate();

    const isSignedInValue = localStorage.getItem("isSignedIn");
    const isSignedIn = isSignedInValue ? JSON.parse(isSignedInValue) : false;

    /*
    When the users hits enter, it will navigate to the search page. If the search bar is empty
    the user will stay on the homepage, or be taken back there.
    */
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (search.trim()) {
            navigate("/search");
        } else {
            navigate("/");
        }
    };

    return (
        <Navbar expand="md" data-bs-theme="dark">
            <Container fluid>
                <Navbar.Brand as={NavLink} to="/" className="logo">
                    <div className="d-flex align-items-center">
                        <GiFilmProjector />
                        <span className="ms-2">FullScreen</span>
                    </div>
                </Navbar.Brand>
                {isSignedIn && (
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/Favorites">
                            <div className="d-flex align-items-center">
                                <span className="ms-2">Favorites</span>
                            </div>
                        </Nav.Link>
                    </Nav>
                )}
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
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <NavLink to={"/search/"}>
                            <Button variant="outline-success">Search</Button>
                        </NavLink>
                    </Form>
                </Navbar.Collapse>
                <SignInPopup />
            </Container>
        </Navbar>
    );
};

export default NavbarSearch;
