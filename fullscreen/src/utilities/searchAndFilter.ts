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

export const searchMoviesByString = (movies: Movie[], searchString: string) => {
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

const filterMoviesByGenre = (movies: Movie[], genre: string) => {
    if (genre === "none") {
        return movies;
    } else
        return movies.filter(
            (movie) =>
                typeof movie.genre === "string" &&
                movie.genre.toLowerCase().includes(genre.toLowerCase())
        );
};

/* Sort the search results based on the sort clicked on by user*/
function sortMovies(movieSort: string, results: Movie[]) {
    const sortFunctions: Record<string, (a: Movie, b: Movie) => number> = {
        "Year New-Old": (a, b) => b.releaseYear - a.releaseYear,
        "Year Old-New": (a, b) => a.releaseYear - b.releaseYear,
        "Ranking High-Low": (a, b) => b.rating - a.rating,
        "Ranking Low-High": (a, b) => a.rating - b.rating,
        "A-Z": (a, b) => String(a.title).localeCompare(b.title),
        "Z-A": (a, b) => String(b.title).localeCompare(a.title),
    };

    const sortFunction = sortFunctions[movieSort];

    if (sortFunction) {
        return results.sort(sortFunction);
    }

    return results;
}

/* Check if the user has chosen to filter and/or sort the search results */
export function checkFilter(
    searchResults: Movie[],
    movieGenreFilter: string,
    movieSort: string
) {
    const hasNoFilter = movieGenreFilter === "none";
    const hasNoSort = movieSort === "none";

    if (hasNoFilter && hasNoSort) {
        return searchResults;
    }

    const moviesToSort = hasNoFilter
        ? searchResults
        : filterMoviesByGenre(searchResults, movieGenreFilter);

    return hasNoSort ? moviesToSort : sortMovies(movieSort, moviesToSort);
}
