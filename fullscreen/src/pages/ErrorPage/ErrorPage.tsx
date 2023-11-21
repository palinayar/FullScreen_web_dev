// External Imports
import { useRecoilValue } from "recoil";

// Internal Imports
import { errorState } from "../../recoil/atoms/errorState";

// CSS Imports
import "./ErrorPage.css";

/**
 * ErrorPage Component
 *
 * A page component that is displayed when an error occurs in the application.
 * Provides a user-friendly message indicating that something went wrong.
 *
 * @component
 * @returns {JSX.Element} The rendered ErrorPage component.
 */
const ErrorPage = () => {
    const errorMessage = useRecoilValue(errorState);

    return (
        <>
            <header
                role="banner"
                className="error-page header"
                data-test="error-heading"
            >
                <h1>Oops!</h1>
            </header>
            <main className="error-page" data-test="error-page">
                <h2>Something went wrong.</h2>
                <p>
                    {errorMessage ||
                        "We can't find the page you're looking for."}
                </p>
            </main>
        </>
    );
};

export default ErrorPage;
