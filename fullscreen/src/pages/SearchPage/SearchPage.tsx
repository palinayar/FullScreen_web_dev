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
    selectableGenresAtom,
} from "../../recoil/atoms/searchState";
import { errorState } from "../../recoil/atoms/errorState";
import {
    GET_GENRES_BY_SEARCH_PARAMS,
    GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
} from "../../graphql/movies/movieQueries";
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
 * @returns The rendered SearchPage component.
 */
const SearchPage = () => {
    // Use Recoil to manage global state for search and filter/sort options.
    const searchString = useRecoilValue(searchQueryAtom);
    const [movieGenreFilter, setGenreFilter] = useRecoilState(genreFilterAtom);
    const [movieSort, setSort] = useRecoilState(movieSortAtom);
    const [selectableGenres, setSelectableGenres] =
        useRecoilState(selectableGenresAtom);
    const setError = useSetRecoilState(errorState);

    const [displayCount, setDisplayCount] = useState(16);
    const [moreMovies, setMoreMovies] = useState(true);

    const navigate = useNavigate();

    const {
        data: movieData,
        loading: loading1,
        error: error1,
        refetch: refetchMovies,
    } = useQuery(GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING, {
        variables: {
            substring: searchString,
            sortParam: mapSortOptionToSortArray(movieSort),
            genre: movieGenreFilter,
            displayCount: displayCount + 8, // Add 8 to prefetch the next 8 movies
        },
    });

    const {
        data: genreData,
        loading: loading2,
        error: error2,
        refetch: refetchGenres,
    } = useQuery(GET_GENRES_BY_SEARCH_PARAMS, {
        variables: {
            substring: searchString,
        },
    });

    const isLoading = loading1 || loading2;
    const error = error1 || error2;

    useEffect(() => {
        refetchMovies({
            substring: searchString,
            sortParam: mapSortOptionToSortArray(movieSort),
            genre: movieGenreFilter,
            displayCount: displayCount + 8, // Add 8 to prefetch the next 8 movies
        });

        refetchGenres({
            substring: searchString,
        });
    }, [
        searchString,
        displayCount,
        movieGenreFilter,
        movieSort,
        refetchMovies,
        refetchGenres,
    ]);

    useEffect(() => {
        if (movieData) {
            const dataLen = movieData.searchMoviesBySubstring.length;

            // Checks if there are more movies by seeing
            // if the prefetched data for the next movies contains at least one new movie
            if (dataLen < displayCount + 1) {
                setMoreMovies(false);
            }
        }

        if (genreData) {
            setSelectableGenres(genreData.getMatchingGenres);
        }
    }, [movieData, displayCount, genreData, setSelectableGenres]);

    // Reset displayCount and if there are more movies when a new search is made
    useEffect(() => {
        setMoreMovies(true);
        setDisplayCount(16);
    }, [searchString, movieGenreFilter]);

    if (error) {
        console.log(error);
        setError("Search page could not load.");
        navigate("/error");
    }

    if (isLoading) {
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

    const handleFilterClick = (e: MouseEvent<HTMLElement>) => {
        const clickedGenre = e.currentTarget.id;

        // Check if the clicked genre is already in the filter array
        if (movieGenreFilter.includes(clickedGenre)) {
            // Remove the clicked genre
            setGenreFilter((prevGenres: string[]) =>
                prevGenres.filter((genre: string) => genre !== clickedGenre)
            );
        } else {
            // Add the clicked genre
            setGenreFilter((prevGenres: string[]) => [
                ...prevGenres,
                clickedGenre,
            ]);
        }

        // Filter out genres that are not in selectableGenres
        setGenreFilter((prevGenres: string[]) =>
            prevGenres.filter((genre: string) =>
                selectableGenres.includes(genre)
            )
        );
    };

    // Handler to update the sort option state when a user selects a sort method.
    const handleSortClick = (e: MouseEvent<HTMLElement>) => {
        setSort(e.currentTarget.id);
    };

    const noResultsmessage = () => {
        if (movieGenreFilter.length === 0) {
            return `There are no movies matching your search "${searchString}". The available search-fields are title, release year, director and actors. You can also try to change the filter, which is currently set to "None".`;
        }
        return `There are no movies matching your search "${searchString}". The available search-fields are title, release year, director and actors. You can also try to change the filter, which is currently set to "${movieGenreFilter}".`;
    };

    if (movieData && genreData) {
        const movies = movieData.searchMoviesBySubstring;
        // Display a message if no movies match the search criteria.
        if (movies.length === 0) {
            return (
                <>
                    <header role="banner" data-test="search-page-header">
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
                                    data-test="filter-button"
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
                                    aria-labelledby="dropdownMenuFilterButton"
                                >
                                    <h6 className="dropdown-header">Genre</h6>
                                    {genres.map((genre) => (
                                        <button
                                            key={genre}
                                            className={`dropdown-item ${
                                                movieGenreFilter.includes(
                                                    genre
                                                ) &&
                                                selectableGenres.includes(genre)
                                                    ? "selected"
                                                    : ""
                                            }`}
                                            data-test="filter-choice"
                                            id={genre}
                                            onClick={handleFilterClick}
                                            disabled={
                                                !selectableGenres.includes(
                                                    genre
                                                )
                                            }
                                        >
                                            {genre}
                                        </button>
                                    ))}
                                </section>
                            </section>
                        </section>
                        <section className="filter-sort-wrap center-responsive">
                            <section className="filterSortText">
                                Filter:{" "}
                                {movieGenreFilter.length > 0
                                    ? movieGenreFilter.join(", ")
                                    : "None"}
                            </section>
                        </section>
                        <section className="movies-result">
                            <p data-test="no-results">{noResultsmessage()}</p>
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
                                data-test="filter-button"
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
                                aria-labelledby="dropdownMenuFilterButton"
                            >
                                <h6 className="dropdown-header">Genre</h6>
                                {genres.map((genre) => (
                                    <button
                                        key={genre}
                                        className={`dropdown-item ${
                                            movieGenreFilter.includes(genre)
                                                ? "selected"
                                                : ""
                                        }`}
                                        data-test="filter-choice"
                                        id={genre}
                                        onClick={handleFilterClick}
                                        disabled={
                                            !selectableGenres.includes(genre)
                                        }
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
                                data-test="sort-button"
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
                                aria-labelledby="dropdownMenuSortButton"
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
                                                    data-test="sort-choice"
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
                            Filter:{" "}
                            {movieGenreFilter.length > 0
                                ? movieGenreFilter.join(", ")
                                : "None"}
                        </section>
                        <section className="filterSortText">
                            Sort by: {movieSort}
                        </section>
                    </section>

                    <MovieList movies={movies.slice(0, displayCount)} />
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
