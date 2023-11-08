import { atom } from "recoil";

/**
 * errorState Atom
 *
 * A Recoil atom that manages the global state for error messages in the application.
 *
 * @atom
 * @constant {object} errorState
 * @property {string} key - The unique key identifying this atom in the Recoil state tree.
 * @property {string} default - The default value for the error state (an empty string by default).
 */
export const errorState = atom({
    key: "errorState",
    default: "",
});
