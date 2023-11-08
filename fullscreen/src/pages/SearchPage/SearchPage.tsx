// External Imports
import React, { MouseEvent, useEffect, useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";

// Internal Imports
import MovieList from "../../components/MovieList/MovieList";
import {
    sortOptions,
    genres,
    mapSortOptionToSortArray,
} from "../../utilities/staticCode";
import {
    genreFilterAtom,
    movieSortAtom,
    searchQueryAtom,
} from "../../recoil/atoms/searchState";
import { errorState } from "../../recoil/atoms/errorState";
import { GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING } from "../../graphql/movies/movieQueries";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

// CSS Imports
import "./SearchPage.css";

/**
 * SearchPage Component
 *
 * A page component that displays search results based on user input and allows
 * filtering and sorting options. It utilizes Recoil for managing global state
 * related to search, genre filtering, and sorting preferences.
 *
 * @component
 * @returns {JSX.Element} The rendered SearchPage component.
 */
const SearchPage = () => {
    // Use Recoil to manage global state for search and filter/sort options.
    const searchString = useRecoilValue(searchQueryAtom);
    const [movieGenreFilter, setGenreFilter] = useRecoilState(genreFilterAtom);
    const [movieSort, setSort] = useRecoilState(movieSortAtom);
    const setError = useSetRecoilState(errorState);

    const [displayCount, setDisplayCount] = useState(16);
    const [moreMovies, setMoreMovies] = useState(true);

    const navigate = useNavigate();

    const { data, loading, error, refetch } = useQuery(
        GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
        {
            variables: {
                substring: searchString,
                sortParam: mapSortOptionToSortArray(movieSort),
                genre: movieGenreFilter,
                displayCount: displayCount + 8, // Add 8 to prefetch the next 8 movies
            },
        }
    );

    useEffect(() => {
        refetch({
            substring: searchString,
            sortParam: mapSortOptionToSortArray(movieSort),
            genre: movieGenreFilter,
            displayCount: displayCount + 8, // Add 8 to prefetch the next 8 movies
        });
    }, [searchString, displayCount, movieGenreFilter, movieSort, refetch]);

    useEffect(() => {
        if (data) {
            const dataLen = data.searchMoviesBySubstring.length;

            // Checks if there are more movies by seeing
            // if the prefetched data for the next movies contains at least one new movie
            if (dataLen < displayCount + 1) {
                setMoreMovies(false);
            }
        }
    }, [data, displayCount]);

    // Reset displayCount and if there are more movies when a new search is made
    useEffect(() => {
        setMoreMovies(true);
        setDisplayCount(16);
    }, [searchString]);

    if (error) {
        console.log(error);
        setError("Search page could not load.");
        navigate("/error");
    }

    if (loading) {
        return (
            <main>
                <LoadingSpinner />
            </main>
        );
    }

    // Handler to load more movies into the view by increasing the display count.
    const loadMoreMovies = () => {
        setDisplayCount(displayCount + 8);
    };

    // Handler to update the genre filter state when a user selects a genre.
    const handleFilterClick = (e: MouseEvent<HTMLElement>) => {
        setGenreFilter(e.currentTarget.id);
    };

    // Handler to update the sort option state when a user selects a sort method.
    const handleSortClick = (e: MouseEvent<HTMLElement>) => {
        setSort(e.currentTarget.id);
    };

    if (data) {
        const movieData = data.searchMoviesBySubstring;

        // Display a message if no movies match the search criteria.
        if (movieData.length === 0) {
            return (
                <>
                    <header role="banner">
                        <h1 className="search-h1">Search Results</h1>
                    </header>
                    <main>
                        <section className="dropdown-wrapper center-responsive">
                            <section
                                aria-label="Filter"
                                className="dropdown"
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
                                    Filter
                                </button>
                                <section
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
                                </section>
                            </section>
                        </section>
                        <section className="filter-sort-wrap center-responsive">
                            <section className="filterSortText">
                                Filter: {movieGenreFilter}
                            </section>
                        </section>
                        <section className="movies-result">
                            <p data-test="no-results">
                                There are no movies matching your search "
                                {searchString}".<br></br> The available
                                search-fields are title, release year, director
                                and actors.<br></br> You can also try to change
                                the filter, which is currently set to "
                                {movieGenreFilter}".
                            </p>
                        </section>
                    </main>
                </>
            );
        }
        return (
            <>
                <style type="text/css">
                    {`
                        .movie-card-wrapper {
                            margin-bottom: 15px;
                            
                        }
                        .movie-card-container{
                            gap: 15px; 
                        } 
                    `}
                </style>
                <header role="banner">
                    <h1 className="search-h1">Search Results</h1>
                </header>

                <main>
                    <section className="dropdown-wrapper center-responsive">
                        {/* Filter dropdowns */}
                        <section
                            aria-label="Filter"
                            className="dropdown"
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
                                Filter
                            </button>
                            <section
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
                            </section>
                        </section>
                        {/* Sort dropdowns */}
                        <section
                            aria-label="Sort"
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
                            <section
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
                            </section>
                        </section>
                    </section>
                    <section className="filter-sort-wrap center-responsive">
                        <section className="filterSortText">
                            Filter: {movieGenreFilter}
                        </section>
                        <section className="filterSortText">
                            Sort by: {movieSort}
                        </section>
                    </section>

                    <MovieList movies={movieData.slice(0, displayCount)} />
                    {moreMovies && (
                        <button
                            data-test="load-more-button"
                            type="button"
                            className="gradiant-btn"
                            onClick={loadMoreMovies}
                        >
                            Load more movies
                        </button>
                    )}
                </main>
            </>
        );
    }
};

export default SearchPage;
