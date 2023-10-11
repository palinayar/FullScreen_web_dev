import { Movie } from "../types/MovieTypes";

/**
 * @param movieData a list of Movie objects containing all movies
 * @param staffMovieRecs a list of the titles of the staffs' choices
 * @returns A list of Movie objects corresponding to the staffs' choices
 */
export const getStaffPicks = (
    movieData: Movie[],
    staffMovieRecs: string[]
): Movie[] => {
    const lowerCasedRecs = staffMovieRecs.map((rec) => rec.toLowerCase());

    return movieData.filter(
        (movie) =>
            typeof movie.title === "string" &&
            lowerCasedRecs.includes(movie.title.toLowerCase())
    );
};
