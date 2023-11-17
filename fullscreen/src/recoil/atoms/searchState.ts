import { atom } from "recoil";

/**
 * searchQueryAtom Atom
 *
 * A Recoil atom that manages the global state for the search query in the application.
 *
 * @atom
 * @constant {object} searchQueryAtom
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {string} default - The default value for the search query (retrieved from sessionStorage or an empty string if not available).
 */
export const searchQueryAtom = atom({
    key: "searchQuery",
    default: sessionStorage.getItem("search") || "",
});

/**
 * genreFilterAtom Atom
 *
 * A Recoil atom that manages the global state for the movie genre filter in the application.
 *
 * @atom
 * @constant {object} genreFilterAtom
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {array} default - The default value for the genre filter (retrieved from sessionStorage or set to an empty array if not available).
 */
export const genreFilterAtom = atom({
    key: "movieGenreFilter",
    default: (() => {
        const storedValue = sessionStorage.getItem("movieGenreFilter");
        return storedValue ? JSON.parse(storedValue) : [];
    })(),
    effects_UNSTABLE: [
        ({ onSet }) => {
            onSet((newValue) => {
                sessionStorage.setItem(
                    "movieGenreFilter",
                    JSON.stringify(newValue)
                );
            });
        },
    ],
});

/**
 * selectableGenresAtom Atom
 *
 * A Recoil atom that manages the global state for the selectable movie genres in the application.
 *
 * @atom
 * @constant {object} selectableGenresAtom
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {array} default - The default value for the genre filter (retrieved from sessionStorage or set to an empty array if not available).
 */
export const selectableGenresAtom = atom({
    key: "selectableMovieGenres",
    default: (() => {
        const storedValue = sessionStorage.getItem("selectableMovieGenres");
        return storedValue ? JSON.parse(storedValue) : [];
    })(),
    effects_UNSTABLE: [
        ({ onSet }) => {
            onSet((newValue) => {
                sessionStorage.setItem(
                    "selectableMovieGenres",
                    JSON.stringify(newValue)
                );
            });
        },
    ],
});

/**
 * movieSortAtom Atom
 *
 * A Recoil atom that manages the global state for the movie sort option in the application.
 *
 * @atom
 * @constant {object} movieSortAtom
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {string} default - The default value for the movie sort option (retrieved from sessionStorage or set to "Ranking High-Low" if not available).
 */
export const movieSortAtom = atom({
    key: "movieSort",
    default: sessionStorage.getItem("sort") || "Ranking High-Low",
});
