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
 * @property {string} default - The default value for the genre filter (retrieved from sessionStorage or set to "None" if not available).
 */
export const genreFilterAtom = atom({
    key: "movieGenreFilter",
    default: sessionStorage.getItem("filter") || "None",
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
