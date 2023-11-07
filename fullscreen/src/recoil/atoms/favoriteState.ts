import { atom } from "recoil";

export const favoriteMovieIdsState = atom<string[]>({
    key: "favoriteMovieIds",
    default: [],
});
