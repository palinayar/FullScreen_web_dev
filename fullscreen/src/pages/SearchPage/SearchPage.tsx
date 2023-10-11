import { useRecoilState, useRecoilValue } from "recoil";
import {
    displayCountAtom,
    genreFilterAtom,
    movieSortAtom,
    searchQueryAtom,
} from "../../recoil/atoms/searchState";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./SearchPage.css";
import React from "react";
import FilmList from "../../components/FilmList/FilmList";
import { MouseEvent } from "react";
import {
    checkFilter,
    searchMoviesByString,
} from "../../utilities/searchAndFilter";
import { sortOptions, genres } from "../../utilities/staticCode";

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
    const [displayCount, setDisplayCount] = useRecoilState(displayCountAtom);
    const [movieGenreFilter, setGenreFilter] = useRecoilState(genreFilterAtom);
    const [movieSort, setSort] = useRecoilState(movieSortAtom);

    /* 
    Filter the data based on the searchString
    Possible search fields: title, releaseYear, certificate, runtime, director, actors
    Use prettier-ignore to prevent prettier from removing parenthesis from movie.star4 in line 81
    */
    const searchResults = searchMoviesByString(movieData, searchString);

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

    /* The final search results, after filtering and sorting */
    const finalResults = checkFilter(
        searchResults,
        movieGenreFilter,
        movieSort
    );

    /*  Limit the number of search results to max 12 */
    const limitedFinalResults = finalResults.slice(0, parseInt(displayCount));

    /*   Load more search results when user clicks on "Load More Movies" */
    const loadMoreMovies = () => {
        setDisplayCount(String(parseInt(displayCount) + 6));
    };

    /*  Set the filter and sort based on what the user clicks on */
    const handleFilterClick = (e: MouseEvent<HTMLElement>) => {
        setGenreFilter(e.currentTarget.id);
    };

    const handleSortClick = (e: MouseEvent<HTMLElement>) => {
        setSort(e.currentTarget.id);
    };

    /* Store filter state and sort state in sessionstorage
    sessionStorage.setItem("filter", movieFilter);
    sessionStorage.setItem("sort", movieSort);
    sessionStorage.setItem("search", searchString);
    sessionStorage.setItem("displayCount", String(displayCount));*/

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
                    Number of matching movies: {finalResults.length}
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
                            {genres.map((genre) => (
                                <button
                                    key={genre}
                                    className="dropdown-item"
                                    id={genre}
                                    onClick={handleFilterClick}
                                >
                                    {genre}
                                </button>
                            ))}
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
                        <article
                            className="dropdown-menu"
                            aria-labelledby="dropdownMenuButton"
                        >
                            {Object.entries(sortOptions).map(
                                ([header, options]) => (
                                    <React.Fragment key={header}>
                                        {header && (
                                            <h6 className="dropdown-header">
                                                {header}
                                            </h6>
                                        )}
                                        {options.map(({ id, label }) => (
                                            <button
                                                key={id}
                                                className="dropdown-item"
                                                id={id}
                                                onClick={handleSortClick}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </React.Fragment>
                                )
                            )}
                        </article>
                    </div>
                </div>
                <div className="filterSortWrap">
                    <article className="filterSortText">
                        Filter: {movieGenreFilter}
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
