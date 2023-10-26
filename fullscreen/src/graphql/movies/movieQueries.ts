import { gql } from "@apollo/client";

export const GET_MOVIE_BY_TITLE = gql`
    query SearchMovieByTitle($title: String!) {
        searchMovieByTitle(title: $title) {
            _id
            Poster_Link
            Series_Title
            Released_Year
            Runtime
            Genre
            IMDB_Rating
            Overview
            Director
            Star1
            Star2
            Star3
            Star4
            No_of_Votes
        }
    }
`;

export const GET_MOVIE_BY_ID = gql`
    query GetMovieById($id: ID!) {
        getMovie(id: $id) {
            _id
            Poster_Link
            Series_Title
            Released_Year
            Runtime
            Genre
            IMDB_Rating
            Overview
            Director
            Star1
            Star2
            Star3
            Star4
            No_of_Votes
        }
    }
`;

export const GET_ALL_MOVIES = gql`
    query GetAllMovies {
        getMovies {
            _id
            Poster_Link
            Series_Title
            Released_Year
            Runtime
            Genre
            IMDB_Rating
            Overview
            Director
            Star1
            Star2
            Star3
            Star4
            No_of_Votes
        }
    }
`;

// Not completed, will complete in different branch

// const GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING = gql`
//     query FindSubstringMovies($substring: String!) {
//         searchMoviesBySubstring(substring: $substring) {
//             _id
//             Poster_Link
//             Series_Title
//             Released_Year
//             Runtime
//             Genre
//             IMDB_Rating
//             Overview
//             Director
//             Star1
//             Star2
//             Star3
//             Star4
//             No_of_Votes
//         }
//     }
// `;

// client
//     .query({
//         query: GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING,
//         variables: {
//             substring: "an", // Replace with your desired substring
//         },
//     })
//     .then((result) => {
//         const movies = result.data.searchMoviesBySubstring;
//         console.log("Movies containing 'an':", movies);
//     })
//     .catch((error) => {
//         console.error("Error querying for movies:", error);
//     });
