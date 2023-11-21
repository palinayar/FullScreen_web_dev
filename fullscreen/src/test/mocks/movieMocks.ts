// External imports
import { MockedResponse } from "@apollo/client/testing";
import { vi } from "vitest";

// Internal imports
import {
    GET_ALL_MOVIES,
    GET_MOVIES_MATCHING_TITLES,
    GET_MOVIE_BY_ID,
    GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
} from "../../graphql/movies/movieQueries";
import { Movie, User } from "../../types/MovieTypes";
import { CREATE_USER } from "../../graphql/users/userQueries";
import { ADD_MOVIE_TO_FAVORITE_LIST } from "../../graphql/favorites/favoritesQueries";

export const mockedMovies: Movie[] = Array.from(
    { length: 24 },
    (_, index): Movie => ({
        _id: (index + 1).toString(),
        Poster_Link: `poster${index + 1}.jpg`,
        Series_Title: `Movie ${index + 1}`,
        Released_Year: 2020 + (index % 4),
        Runtime: `${1 + (index % 3)}h ${30 + (index % 2) * 15}min`,
        Genre: ["Action", "Drama", "Comedy", "Sci-Fi"][index % 4],
        IMDB_Rating: parseFloat((5.0 + (index % 5)).toFixed(1)),
        Overview: `Overview text for Movie ${index + 1}.`,
        Meta_score: 50 + (index % 50),
        Director: `Director ${index + 1}`,
        Star1: `Actor ${index * 4 + 1}`,
        Star2: `Actor ${index * 4 + 2}`,
        Star3: `Actor ${index * 4 + 3}`,
        Star4: `Actor ${index * 4 + 4}`,
        No_of_Votes: 500 + index * 100,
    })
);

export const mockedFavoriteMovies: Movie[] = [
    {
        _id: "mocked-movie-id",
        Poster_Link: "Poster URL",
        Series_Title: "Test Movie",
        Released_Year: 2021,
        Runtime: "142 min",
        Genre: "Drama",
        IMDB_Rating: 9.4,
        Overview: "Overview",
        Meta_score: 78,
        Director: "Director 1",
        Star1: "Star 1",
        Star2: "Star 2",
        Star3: "Star 3",
        Star4: "Star 4",
        No_of_Votes: 3000000,
    },
];

export const mockedUser: User = {
    _id: "mocked-user-id",
    name: "Test User",
    email: "test@user.com",
    age: 25,
    favoriteListId: "mocked-favorite-list-id",
};

export const mockGetAllMovies: MockedResponse[] = [
    {
        request: {
            query: GET_ALL_MOVIES,
        },
        result: {
            data: {
                movies: mockedMovies,
            },
        },
    },
];

export const mockCreateUser: MockedResponse[] = [
    {
        request: {
            query: CREATE_USER,
            variables: {
                input: {
                    name: "Test User",
                    email: "test@user.com",
                    age: 25,
                },
            },
        },
        result: {
            data: {
                createUser: {
                    _id: "mocked-user-id",
                    name: "Test User",
                    email: "test@user.com",
                    age: 25,
                    favoriteListId: "mocked-favorite-list-id", // Include other fields as expected from the mutation
                },
            },
        },
    },
];

export const mockAddMoviesToFavoriteList: MockedResponse[] = [
    {
        request: {
            query: ADD_MOVIE_TO_FAVORITE_LIST,
            variables: {
                input: {
                    movieid: "mocked-movie-id",
                    userid: "mocked-user-id",
                },
            },
        },
        result: {
            data: {
                addMovieToFavoriteList: {
                    _id: "mocked-user-id",
                    movies: mockedFavoriteMovies,
                },
            },
        },
    },
    {
        request: {
            query: ADD_MOVIE_TO_FAVORITE_LIST,
            variables: {
                input: {
                    movieid: "actual-id",
                    userid: null,
                },
            },
        },
        result: {
            data: {
                addMovieToFavoriteList: {
                    _id: "mocked-user-id",
                    movies: mockedFavoriteMovies,
                },
            },
        },
    },
];

const mockFunction = vi.fn();

// Create a mock for the GraphQL query with a delayed response
export const mocks = [
    {
        request: {
            query: GET_MOVIE_BY_ID,
            variables: { id: "" },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "sortParam",
                sortParam: mockFunction,
                genre: "None",
                displayCount: 24,
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
        // result: {
        //     result: () => {
        //         return new Promise((resolve) => {
        //             // Delay the response for 1 second
        //             setTimeout(
        //                 () =>
        //                     resolve({
        //                         data: {
        //                             mockedMovies,
        //                         },
        //                     }),
        //                 1000
        //             );
        //         });
        //     },
        // },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "",
                sortParam: ["IMDB_Rating", "desc"],
                genre: "None",
                displayCount: 24,
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "",
                sortParam: ["IMDB_Rating", "desc"],
                genre: "",
                displayCount: 24,
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "sortParam",
                sortParam: "",
                genre: "None",
                displayCount: 24,
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "",
                sortParam: ["Released_Year", "desc"],
                genre: "",
                displayCount: 24,
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
    {
        request: {
            query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
            variables: {
                substring: "",
                sortParam: ["Released_Year", "desc"],
                genre: "",
                displayCount: 24,
            },
        },
        result: {
            data: {
                searchMoviesBySubstring: [mockedMovies],
            },
        },
    },
    {
        request: {
            query: GET_MOVIES_MATCHING_TITLES,
            variables: {
                titles: [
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
                ],
            },
        },
        result: {
            data: {
                mockedMovies,
            },
        },
    },
];
