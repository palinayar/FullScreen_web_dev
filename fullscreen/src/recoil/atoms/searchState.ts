import { atom } from "recoil";

export const searchQueryAtom = atom({
    key: "searchQuery",
    default: sessionStorage.getItem("search") || "",
});

export const genreFilterAtom = atom({
    key: "movieGenreFilter",
    default: sessionStorage.getItem("filter") || "None",
});

export const movieSortAtom = atom({
    key: "movieSort",
    default: sessionStorage.getItem("sort") || "Ranking High-Low",
});
