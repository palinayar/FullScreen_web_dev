// External Imports
import React, { MouseEvent } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Internal Imports
import FilmList from "../../components/FilmList/FilmList";
import {
    checkFilter,
    searchMoviesByString,
} from "../../utilities/searchAndFilter";
import { sortOptions, genres } from "../../utilities/staticCode";
import {
    displayCountAtom,
    genreFilterAtom,
    movieSortAtom,
    searchQueryAtom,
} from "../../recoil/atoms/searchState";
import { Movie } from "../../types/MovieTypes";

// CSS/Style Imports
import "./SearchPage.css";

interface SearchPageProps {
    movieData: Movie[];
}

const SearchPage = ({ movieData }: SearchPageProps) => {
    // Use Recoil to manage global state for search and filter/sort options.
    const searchString = useRecoilValue(searchQueryAtom);
    const [displayCount, setDisplayCount] = useRecoilState(displayCountAtom);
    const [movieGenreFilter, setGenreFilter] = useRecoilState(genreFilterAtom);
    const [movieSort, setSort] = useRecoilState(movieSortAtom);

    const searchResults = searchMoviesByString(movieData, searchString);

    // Display a message if no movies match the search criteria.
    if (searchResults.length === 0) {
        return (
            <>
                <article>
                    <h2 className="search-h2">Search Results</h2>
                    <p className="num-movies">
                        Number of movies matching your search:{" "}
                        {searchResults.length}
                    </p>
                    <p>
                        There are no movies matching your search "{searchString}
                        " .<br></br>
                        The available search-fields are title, release year,
                        runtime, director and actors.
                    </p>
                </article>
            </>
        );
    }

    // Further filter and sort the initial search results based on user-selected filters and sort options.
    const finalResults = checkFilter(
        searchResults,
        movieGenreFilter,
        movieSort
    );

    // Limit the displayed results to the specified count, which can be updated to show more results.
    const limitedFinalResults = finalResults.slice(0, parseInt(displayCount));

    // Handler to load more movies into the view by increasing the display count.
    const loadMoreMovies = () => {
        setDisplayCount(String(parseInt(displayCount) + 6));
    };

    // Handler to update the genre filter state when a user selects a genre.
    const handleFilterClick = (e: MouseEvent<HTMLElement>) => {
        setGenreFilter(e.currentTarget.id);
    };

    // Handler to update the sort option state when a user selects a sort method.
    const handleSortClick = (e: MouseEvent<HTMLElement>) => {
        setSort(e.currentTarget.id);
    };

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
                <h2 className="search-h2">Search Results</h2>
                <p className="num-movies">
                    Number of matching movies: {finalResults.length}
                </p>
                <article className="dropdown-wrapper center-responsive">
                    <article className="dropdown" data-bs-theme="dark">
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
                        <article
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
                        </article>
                    </article>
                    <article
                        className="dropdown center-responsive"
                        data-bs-theme="dark"
                    >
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
                    </article>
                </article>
                <article className="filter-sort-wrap center-responsive">
                    <article className="filterSortText">
                        Filter: {movieGenreFilter}
                    </article>
                    <article className="filterSortText">
                        Sort by: {movieSort}
                    </article>
                </article>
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
