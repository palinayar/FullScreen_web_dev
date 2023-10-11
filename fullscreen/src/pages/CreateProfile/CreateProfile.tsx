import { useState } from "react";
import "./CreateProfile.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const CreateProfile = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const onSubmit = () => {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    };

    return (
        <article className="create-profile-wrapper">
            <h3 className="create-profile-title">Create new profile</h3>

            <Form className="create-profile-form">
                <Form.Group className="test">
                    <Form.Label>Email address:</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Form.Label className="mt-4">Password:</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Form.Label className="mt-4">Confirm password:</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="Enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <Button
                        className="mt-4 create-btn"
                        type="submit"
                        onClick={onSubmit}
                    >
                        Create
                    </Button>
                </Form.Group>
            </Form>
        </article>
    );
};

export default CreateProfile;
