import { atom } from "recoil";

//Benytter oss av string til vi henter det fra en database som gir oss en unik id
export const favoriteMovieIdsState = atom<string[]>({
    key: "favoriteMovieIdsState",
    default: JSON.parse(localStorage.getItem("favoriteMovies") || "[]"),
});
