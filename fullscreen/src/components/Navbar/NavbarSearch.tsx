//import { useState } from "react";
import "./NavbarSearch.css";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiFilmProjector } from "react-icons/gi";
//import { NavLink } from "react-router-dom";
import { useRecoilState } from "recoil";
import { searchQueryAtom } from "../../recoil/atoms/searchAtoms";
import { useNavigate } from "react-router-dom";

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
        // navbar should be dark, but bg-body-tertiary is light
        <Navbar expand="md" bg="dark" data-bs-theme="dark">
            <style type="text/css">
                {`
                          .btn-outline-success {
                            color: #cb4ada;
                            border-color: #cb4ada;
                          }
                          .btn-outline-success:hover {
                            background-color: #cb4ada;
                            border-color: #cb4ada;
                          }
                          .alignSearch {
                            margin: auto; 
                            /* margin-right: 2rem; */
                            margin-top: 0.5rem;
                            width: 80%;
                          }
                          `}
            </style>
            <Container fluid>
                <Navbar.Brand href="#" className="logo">
                    <div className="d-flex align-items-center">
                        <GiFilmProjector /> {/* Icon */}
                        <span className="ms-2">FullScreen</span> {/* Text */}
                    </div>
                </Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link href="#">
                        <div className="d-flex align-items-center">
                            <span className="ms-2">Favorites</span> {/* Text */}
                        </div>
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
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        {/*  <NavLink to={"/search/"}>
                            <Button variant="outline-success">Search</Button>
                        </NavLink> */}
                        <Button variant="outline-success">Search</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavbarSearch;
