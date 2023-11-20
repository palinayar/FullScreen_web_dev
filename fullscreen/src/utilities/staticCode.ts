export const genres = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Family",
    "Fantasy",
    "Drama",
    "Music",
    "Musical",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Western",
];

export const sortArr = [
    ["IMDB_Rating", "asc"],
    ["Series_Title", "asc"],
    ["Released_Year", "asc"],
    ["IMDB_Rating", "desc"],
    ["Series_Title", "desc"],
    ["Released_Year", "desc"],
];

export const sortOptions = {
    Year: [
        { id: "Year New-Old", label: "Sort by New to Old" },
        { id: "Year Old-New", label: "Sort by Old to New" },
    ],
    Ranking: [
        { id: "Ranking High-Low", label: "Sort by High to Low" },
        { id: "Ranking Low-High", label: "Sort by Low to High" },
    ],
    Alphabetically: [
        { id: "A-Z", label: "Sort by A - Z" },
        { id: "Z-A", label: "Sort by Z - A" },
    ],
};

/**
 * Finds the corresponding string from sortArr to be used in Mongoose queries
 *
 * @param sortOptionId option ID string from sortOptions const above
 * @returns corresponding string from sortArray
 */
export const mapSortOptionToSortArray = (sortOptionId: string) => {
    switch (sortOptionId) {
        case "Ranking High-Low":
            return sortArr[3];
        case "Ranking Low-High":
            return sortArr[0];
        case "Year New-Old":
            return sortArr[5];
        case "Year Old-New":
            return sortArr[2];
        case "A-Z":
            return sortArr[1];
        case "Z-A":
            return sortArr[4];
        default:
            return null; // Handle unknown options
    }
};

export const staffMovieRecs = [
    "the muppet christmas carol",
    "forrest gump",
    "rain man",
    "coco",
    "interstellar",
    "wall·e",
    "about time",
    "ratatouille",
    "hidden figures",
    "little women",
    "wreck-it ralph",
    "the imitation game",
    "the perks of being a wallflower",
    "tangled",
    "the nightmare before christmas",
    "knives out",
    "lego batman",
    "little miss sunshine",
    "get out",
    "coraline",
    "avengers: infinity war",
    "the lion king",
    "spotlight",
    "thor: ragnarok",
];

export const trailerTitles = [
    "Lego Batman",
    "Forrest Gump",
    "Avengers: Infinity War",
    "Coco",
    "About Time",
    "Rain Man",
    "Little Miss Sunshine",
];

export const testUser = {
    name: "Test User",
    email: "test@user.com",
    age: 25,
};
