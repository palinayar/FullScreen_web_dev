// External imports
import Spinner from "react-bootstrap/Spinner";

/**
 * LoadingSpinner component displays a spinning animation to indicate loading or processing.
 */
const LoadingSpinner = () => {
    return (
        <section className="d-flex justify-content-center">
            <Spinner
                variant="light"
                animation="border"
                role="status"
                data-test="loading-spinner"
            >
                <span className="visually-hidden">Loading...</span>
            </Spinner>
        </section>
    );
};

export default LoadingSpinner;
