import { Movie } from "../types/MovieTypes";

// Fields of the Movie type that can be searched
const SEARCHABLE_FIELDS: (keyof Movie)[] = [
    "title",
    "releaseYear",
    "runtime",
    "director",
    "star1",
    "star2",
    "star3",
    "star4",
];

/**
 * Finds movies with that match a search.
 *
 * @param {Movie[]} movies - The array of movies to search through.
 * @param {string} searchString - The string to search for in the movie fields.
 * @returns An array of movies that match the search string.
 */
export const searchMoviesByString = (movies: Movie[], searchString: string) => {
    // Filter the movies array to only include movies where at least one field
    // contains the search string
    return movies.filter((movie) =>
        SEARCHABLE_FIELDS.some(
            (field) =>
                movie[field] !== undefined &&
                movie[field] !== null &&
                movie[field]
                    .toString()
                    .toLowerCase()
                    .includes(searchString.toLowerCase())
        )
    );
};

/**
 * Filter an array of movies by genre.
 *
 * @param {Movie[]} movies - The array of movies to filter.
 * @param {string} genre - The genre to filter by.
 * @returns An array of movies that match the genre.
 */
const filterMoviesByGenre = (movies: Movie[], genre: string) => {
    if (genre === "None") {
        return movies;
    } else
        return movies.filter(
            (movie) =>
                typeof movie.genre === "string" &&
                movie.genre.toLowerCase().includes(genre.toLowerCase())
        );
};

/**
 * Sort an array of movies according to a specified sort order.
 *
 * @param {string} movieSort - The sort order to apply.
 * @param {Movie[]} results - The array of movies to sort.
 * @returns The sorted array of movies.
 */
function sortMovies(movieSort: string, results: Movie[]) {
    // Define a record object with sort functions for each possible sort order
    const sortFunctions: Record<string, (a: Movie, b: Movie) => number> = {
        "Year New-Old": (a, b) => b.releaseYear - a.releaseYear,
        "Year Old-New": (a, b) => a.releaseYear - b.releaseYear,
        "Ranking High-Low": (a, b) => b.rating - a.rating,
        "Ranking Low-High": (a, b) => a.rating - b.rating,
        "A-Z": (a, b) => String(a.title).localeCompare(b.title),
        "Z-A": (a, b) => String(b.title).localeCompare(a.title),
    };

    // Get the sort function for the specified sort order from the sortFunctions object
    const sortFunction = sortFunctions[movieSort];

    if (sortFunction) {
        return results.sort(sortFunction);
    }

    return results;
}

/**
 * Filter and sort an array of movie search results based on genre and sort order.
 *
 * @param {Movie[]} searchResults - The search results.
 * @param {string} movieGenreFilter - The genre filter.
 * @param {string} movieSort - The sort order.
 * @returns The filtered and sorted search results.
 * @description
 * Based on the filter and sort choices, the search result will be filtered and sorted.
 **/
export function checkFilter(
    searchResults: Movie[],
    movieGenreFilter: string,
    movieSort: string
) {
    const hasNoFilter = movieGenreFilter === "None";
    const hasNoSort = movieSort === "None";

    if (hasNoFilter && hasNoSort) {
        return searchResults;
    }

    const moviesToSort = hasNoFilter
        ? searchResults
        : filterMoviesByGenre(searchResults, movieGenreFilter);

    // If there is a sort, apply it, otherwise return the (possibly filtered) search results
    return hasNoSort ? moviesToSort : sortMovies(movieSort, moviesToSort);
}
