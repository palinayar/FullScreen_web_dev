import { atom } from "recoil";

/**
 * userState Atom
 *
 * A Recoil atom that manages the global state for the user ID in the application.
 *
 * @atom
 * @constant {object} userState
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {string} default - The default value for the user ID (retrieved from localStorage or null if not available).
 * @property {Array} effects_UNSTABLE - An array of functions to execute effects on the atom state.
 *   - The function provided here sets a new user ID in localStorage when the atom value is updated.
 */
export const userState = atom({
    key: "userState",
    default: null,
});
