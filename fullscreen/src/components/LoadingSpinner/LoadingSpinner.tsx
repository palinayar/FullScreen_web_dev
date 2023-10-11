import Spinner from "react-bootstrap/Spinner";

const LoadingSpinner = () => {
    return (
        <article className="d-flex justify-content-center">
            <Spinner variant="light" animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
            </Spinner>
        </article>
    );
};

export default LoadingSpinner;
