import { useRecoilValue } from "recoil";

import "./ErrorPage.css";
import { errorState } from "../../recoil/atoms/errorState";

const ErrorPage = () => {
    const errorMessage = useRecoilValue(errorState);

    return (
        <article className="error-page">
            <h1>Oops!</h1>
            <h2>Something went wrong.</h2>
            <p>
                {errorMessage || "We can't find the page you're looking for."}
            </p>
            <a href="/" className="error-button">
                Go Home
            </a>
        </article>
    );
};

export default ErrorPage;
