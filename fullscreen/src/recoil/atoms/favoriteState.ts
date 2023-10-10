import { atom } from "recoil";

//Benytter oss av string til vi henter det fra en database som gir oss en unik id
export const favoriteMovieIdsState = atom<string[]>({
    key: "favoriteMovieIds",
    default: [],
    effects_UNSTABLE: [
        ({ setSelf, onSet }) => {
            // On load: Restore from localStorage
            const savedFavorites = localStorage.getItem("favoriteMovies");
            if (savedFavorites != null) {
                setSelf(JSON.parse(savedFavorites));
            }

            // On set: Store to localStorage
            onSet((newFavoriteMovieIds) => {
                localStorage.setItem(
                    "favoriteMovies",
                    JSON.stringify(newFavoriteMovieIds)
                );
            });
        },
    ],
});
