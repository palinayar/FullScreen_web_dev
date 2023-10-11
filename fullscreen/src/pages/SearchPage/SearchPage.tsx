import { useRecoilValue } from "recoil";
import { searchQueryAtom } from "../../recoil/atoms/searchState";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./SearchPage.css";
import { useState, useEffect } from "react";
import FilmList from "../../components/FilmList/FilmList";
import { MouseEvent } from "react";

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
    const [movieFilter, setFilter] = useState("none");
    const [movieSort, setSort] = useState("none");

    useEffect(() => {
        /* Check if the filterstate is stored in sessionStorage */
        const storedFilter = sessionStorage.getItem("filter");
        const storedSort = sessionStorage.getItem("sort");

        const storedDisplayCount = sessionStorage.getItem("displayCount");
        const displayCount = Number(storedDisplayCount);

        if (storedFilter !== null) {
            setFilter(storedFilter);
        }

        if (storedSort !== null) {
            setSort(storedSort);
        }

        setDisplayCount(displayCount);
    }, []);

    /* 
    Filter the data based on the searchString
    Possible search fields: title, releaseYear, certificate, runtime, director, actors
    Use prettier-ignore to prevent prettier from removing parenthesis from movie.star4 in line 81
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
            (typeof movie.director === "string" &&
                movie.director
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.star1 === "string" &&
                movie.star1
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.star2 === "string" &&
                movie.star2
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.star3 === "string" &&
                movie.star3
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) ||
            (typeof movie.star4 === "string" &&
               (movie.star4)
                    .toLowerCase()
                    .includes(searchString.toLowerCase())) // prettier-ignore
    );

    /* If there are no search results, display this message */
    if (searchResults.length === 0) {
        return (
            <>
                <article>
                    <h2>Search Results</h2>
                    <p className="numMovies">
                        Number of movies matching your search:{" "}
                        {searchResults.length}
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

    /* Filter the search results based on the genre clicked on by user*/
    const filteredMovies = searchResults.filter(
        (movie) =>
            typeof movie.genre === "string" &&
            movie.genre.toLowerCase().includes(movieFilter.toLowerCase())
    );

    /* Sort the search results based on the sort clicked on by user*/
    function sortMovies(movieSort: string, results: Movie[]) {
        let sortedMovies = results;

        if (movieSort === "Year New-Old") {
            sortedMovies = results.sort((a, b) =>
                a.releaseYear > b.releaseYear ? -1 : 1
            );
        } else if (movieSort === "Year Old-New") {
            sortedMovies = results.sort((a, b) =>
                a.releaseYear < b.releaseYear ? -1 : 1
            );
        } else if (movieSort === "Ranking High-Low") {
            sortedMovies = results.sort((a, b) =>
                a.rating > b.rating ? -1 : 1
            );
        } else if (movieSort === "Ranking Low-High") {
            sortedMovies = results.sort((a, b) =>
                a.rating > b.rating ? 1 : -1
            );
        } else if (movieSort === "A-Z") {
            sortedMovies = results.sort((a, b) => (a.title > b.title ? 1 : -1));
        } else if (movieSort === "Z-A") {
            sortedMovies = results.sort((a, b) => (a.title < b.title ? 1 : -1));
        }
        return sortedMovies;
    }

    /* Check if the user has chosen to filter and/or sort the search results */
    function checkFilter() {
        if (movieFilter === "none" && movieSort === "none") {
            return searchResults;
        } else if (movieFilter === "none" && movieSort !== "none") {
            return sortMovies(movieSort, searchResults);
        } else {
            return sortMovies(movieSort, filteredMovies);
        }
    }

    /* The final search results, after filtering and sorting */
    const finalResults = checkFilter();

    /*  Limit the number of search results to max 12 */
    const limitedFinalResults = checkFilter().slice(0, displayCount);

    /*   Load more search results when user clicks on "Load More Movies" */
    const loadMoreMovies = () => {
        setDisplayCount(displayCount + 6);
    };

    /*  Set the filter and sort based on what the user clicks on */
    const handleFilterClick = (e: MouseEvent<HTMLElement>) => {
        setFilter(e.currentTarget.id);
    };

    const handleSortClick = (e: MouseEvent<HTMLElement>) => {
        setSort(e.currentTarget.id);
    };

    /* Store filter state and sort state in sessionstorage */
    sessionStorage.setItem("filter", movieFilter);
    sessionStorage.setItem("sort", movieSort);
    sessionStorage.setItem("search", searchString);
    sessionStorage.setItem("displayCount", String(displayCount));

    /*  Display the final results from filtering, sorting and search*/
    return (
        <>
            <article>
                <style type="text/css">
                    {`
                        .film-card-wrapper {
                            margin-bottom: 15px;
                            
                        }
                        .film-card-container{
                            gap: 15px; 
                        } 
                    `}
                </style>
                <h2>Search Results</h2>
                <p className="numMovies">
                    Number of movies matching your search: {finalResults.length}
                </p>
                <div className="dropdownWrapper">
                    <div className="dropdown" data-bs-theme="dark">
                        <button
                            className="btn btn-secondary dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton"
                            data-bs-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            Filter
                        </button>
                        <div
                            className="dropdown-menu"
                            aria-labelledby="dropdownMenuButton"
                        >
                            <h6 className="dropdown-header">Genre</h6>
                            <button
                                className="dropdown-item"
                                id="none"
                                onClick={handleFilterClick}
                            >
                                None
                            </button>
                            <button
                                className="dropdown-item"
                                id="Action"
                                onClick={handleFilterClick}
                            >
                                Action
                            </button>

                            <button
                                className="dropdown-item"
                                id="Adventure"
                                onClick={handleFilterClick}
                            >
                                Adventure
                            </button>
                            <button
                                className="dropdown-item"
                                id="Animation"
                                onClick={handleFilterClick}
                            >
                                Animation
                            </button>
                            <button
                                className="dropdown-item"
                                id="Comedy"
                                onClick={handleFilterClick}
                            >
                                Comedy
                            </button>
                            <button
                                className="dropdown-item"
                                id="Action"
                                onClick={handleFilterClick}
                            >
                                Crime
                            </button>
                            <button
                                className="dropdown-item"
                                id="Family"
                                onClick={handleFilterClick}
                            >
                                Family
                            </button>
                            <button
                                className="dropdown-item"
                                id="Fantasy"
                                onClick={handleFilterClick}
                            >
                                Fantasy
                            </button>
                            <button
                                className="dropdown-item"
                                id="Drama"
                                onClick={handleFilterClick}
                            >
                                Drama
                            </button>
                            <button
                                className="dropdown-item"
                                id="Music"
                                onClick={handleFilterClick}
                            >
                                Music
                            </button>
                            <button
                                className="dropdown-item"
                                id="Musical"
                                onClick={handleFilterClick}
                            >
                                Musical
                            </button>
                            <button
                                className="dropdown-item"
                                id="Romance"
                                onClick={handleFilterClick}
                            >
                                Romance
                            </button>
                            <button
                                className="dropdown-item"
                                id="Sci-Fi"
                                onClick={handleFilterClick}
                            >
                                Sci-Fi
                            </button>
                            <button
                                className="dropdown-item"
                                id="Thriller"
                                onClick={handleFilterClick}
                            >
                                Thriller
                            </button>
                            <button
                                className="dropdown-item"
                                id="Western"
                                onClick={handleFilterClick}
                            >
                                Western
                            </button>
                        </div>
                    </div>
                    <div className="dropdown" data-bs-theme="dark">
                        <button
                            className="btn btn-secondary dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton"
                            data-bs-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            Sort
                        </button>
                        <div
                            className="dropdown-menu"
                            aria-labelledby="dropdownMenuButton"
                        >
                            <h6 className="dropdown-header">Year</h6>
                            <button
                                className="dropdown-item"
                                id="Year New-Old"
                                onClick={handleSortClick}
                            >
                                Sort by New to Old
                            </button>
                            <button
                                className="dropdown-item"
                                id="Year Old-New"
                                onClick={handleSortClick}
                            >
                                Sort by Old to New
                            </button>

                            <div className="dropdown-divider"></div>

                            <h6 className="dropdown-header">Ranking</h6>
                            <button
                                className="dropdown-item"
                                id="Ranking High-Low"
                                onClick={handleSortClick}
                            >
                                Sort by High to Low
                            </button>
                            <button
                                className="dropdown-item"
                                id="Ranking Low-High"
                                onClick={handleSortClick}
                            >
                                Sort by Low to High
                            </button>

                            <div className="dropdown-divider"></div>

                            <h6 className="dropdown-header">Alphabetically</h6>
                            <button
                                className="dropdown-item"
                                id="A-Z"
                                onClick={handleSortClick}
                            >
                                Sort by A - Z
                            </button>
                            <button
                                className="dropdown-item"
                                id="Z-A"
                                onClick={handleSortClick}
                            >
                                Sort by Z - A
                            </button>
                            <div className="dropdown-divider"></div>
                            <button
                                className="dropdown-item"
                                id="none"
                                onClick={handleSortClick}
                            >
                                None
                            </button>
                        </div>
                    </div>
                </div>
                <div className="filterSortWrap">
                    <article className="filterSortText">
                        Filter: {movieFilter}
                    </article>
                    <article className="filterSortText">
                        Sort by: {movieSort}
                    </article>
                </div>
                <FilmList movies={limitedFinalResults} />
                {limitedFinalResults.length < finalResults.length && (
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
