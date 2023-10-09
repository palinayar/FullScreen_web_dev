import { useRecoilValue } from "recoil";
import { searchQueryAtom } from "../../recoil/atoms/searchAtoms";
import "bootstrap/dist/css/bootstrap.min.css";
import "./SearchPage.css";
import { useState } from "react";
import FilmList from "../../components/FilmList/FilmList";

interface SearchPageProps {
    movieData: Movie[];
}

const SearchPage = ({ movieData }: SearchPageProps) => {
    /*
    The value will change in realtime, meaning that the searchString will be updated
    everytime the user types a new character.
    */
    const searchString = useRecoilValue(searchQueryAtom);

    /* Limit the inital number of search results to max 12 */
    const [displayCount, setDisplayCount] = useState(12);

    /* 
    Filter the data based on the searchString
    Possible search fields: title, releaseYear, certificate, runtime, genre, director, gross 
    Not possible search fields: poster, rating, metascore, numOfVotes
    */
    const searchResults = movieData.filter(
        (movie) =>
            (typeof movie.title === "string" &&
                movie.title
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            String(movie.releaseYear).includes(searchString.toLowerCase()) ||
            (typeof movie.certificate === "string" &&
                movie.certificate
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.runtime === "string" &&
                movie.runtime
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.genre === "string" &&
                movie.genre
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.director === "string" &&
                movie.director
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            String(movie.gross).includes(searchString.toLowerCase())
    );

    /*  Limit the number of search results to max 12 */
    const limitedSearchResults = searchResults.slice(0, displayCount);

    /*  Get the number of the search results */
    const searchResultsLength = searchResults.length;

    /*   Load more search results */
    const loadMoreMovies = () => {
        setDisplayCount(displayCount + 6);
    };

    /* If there are no search results, display this message */
    if (limitedSearchResults.length === 0) {
        return (
            <>
                <article>
                    <h2>Search Results</h2>
                    <p className="numMovies">
                        Number of movies matching your search:{" "}
                        {searchResultsLength}
                    </p>
                    <p>
                        There are no movies matching your search "{searchString}
                        " .<br></br>
                        The available search-fields are title, release year,
                        certificate, runtime, genre, director and gross.
                    </p>
                </article>
            </>
        );
    }

    /*  If there are search results, display them */
    return (
        <>
            <article>
                <style type="text/css">
                    {`
                        .film-card-wrapper {
                            margin-bottom: 15px;
                        }
                         
                    `}
                </style>
                <h2>Search Results</h2>
                <p className="numMovies">
                    Number of movies matching your search: {searchResultsLength}
                </p>
                <FilmList movies={limitedSearchResults} />
                {limitedSearchResults.length < searchResultsLength && (
                    <button
                        type="button"
                        className="gradiantBtn"
                        onClick={loadMoreMovies}
                    >
                        Load more movies
                    </button>
                )}
            </article>
        </>
    );
};

export default SearchPage;
