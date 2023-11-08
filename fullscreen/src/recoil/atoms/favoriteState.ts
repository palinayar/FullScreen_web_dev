import { atom } from "recoil";

/**
 * favoriteMovieIdsState Atom
 *
 * A Recoil atom that manages the global state for favorite movie IDs in the application.
 *
 * @atom
 * @constant {object} favoriteMovieIdsState
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {string[]} default - The default value for the favorite movie IDs (an empty array by default).
 * @property {function[]} effects_UNSTABLE - An array of effect functions associated with this atom.
 *   - `setSelf`: Effect function to set the value of the atom.
 *   - `onSet`: Effect function triggered when the atom's value is set, allowing for side effects.
 */
export const favoriteMovieIdsState = atom<string[]>({
    key: "favoriteMovieIds",
    default: [],
});
