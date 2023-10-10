// Add this line to your import statements
import Spinner from "react-bootstrap/Spinner";

// Replace <p>Loading movies...</p> with the following:
<div className="d-flex justify-content-center">
    <Spinner animation="border" role="status">
        <span className="visually-hidden">Loading...</span>
    </Spinner>
</div>;
