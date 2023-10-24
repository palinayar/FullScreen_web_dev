import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import "./SingInPopup.css";

const SignInPopup = () => {
    const [show, setShow] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [buttonText, setButtonText] = useState("Sign in");

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    /**
     * Specifies what is to happen when a user clicks on the "Sign in" button
     */
    const handleSignInButtonClick = () => {
        if (isSignedIn) {
            // User is signed in, handle sign out
            localStorage.setItem("isSignedIn", JSON.stringify(false));
            setIsSignedIn(false);
            setButtonText("Sign in");
            window.location.reload();
        } else {
            // User is not signed in, show the modal
            handleShow();
        }
    };

    /**
     * Handles a user logging in or out
     */
    const handleLogIn = () => {
        setEmail("");
        setPassword("");
        setShow(false);

        if (isSignedIn) {
            // User is signing out
            localStorage.setItem("isSignedIn", JSON.stringify(false));
            setIsSignedIn(false);
            setButtonText("Sign in");
        } else {
            // User is signing in
            localStorage.setItem("isSignedIn", JSON.stringify(true));
            setIsSignedIn(true);
            setButtonText("Sign out");
        }
        window.location.reload();
    };

    useEffect(() => {
        const isSignedInValue = localStorage.getItem("isSignedIn");
        if (isSignedInValue !== null) {
            const isSignedIn = JSON.parse(isSignedInValue);
            setIsSignedIn(isSignedIn);
            setButtonText(isSignedIn ? "Sign out" : "Sign in");
        }
    }, []);

    return (
        <>
            {/* <Navbar.Collapse id="navbarScroll">
                <Button
                    className="gradiantBtn sign-in-btn"
                    variant="primary"
                    onClick={handleSignInButtonClick}
                >
                    {buttonText}
                </Button>
            </Navbar.Collapse> */}

            <Modal className="sign-in-modal" show={show} onHide={handleClose}>
                <Modal.Header>
                    <h3>Welcome!</h3>
                </Modal.Header>
                <Modal.Body className="modalsign">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="login-box"
                        data-bs-theme="dark"
                    />

                    <br></br>
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-box"
                        data-bs-theme="dark"
                    />
                    <br></br>
                    <article className="log-in-btn-wrapper">
                        <Button
                            className="log-in-btn"
                            variant="outline-success"
                            onClick={handleLogIn}
                        >
                            Log in
                        </Button>
                    </article>

                    <br></br>
                    <NavLink
                        className="create-profile-link"
                        to="/create-profile/"
                        onClick={handleClose}
                    >
                        Create profile
                    </NavLink>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default SignInPopup;
