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

export const GET_MOVIE_BY_TITLE_CONTAINING_SUBSTRING = gql`
    query FindSubstringMovies(
        $substring: String!
        $sortParam: [String]!
        $genre: [String]!
        $displayCount: Int!
    ) {
        searchMoviesBySubstring(
            substring: $substring
            sortParam: $sortParam
            genre: $genre
            displayCount: $displayCount
        ) {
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

export const GET_GENRES_BY_SEARCH_PARAMS = gql`
    query GetMatchingGenres($substring: String!) {
        getMatchingGenres(substring: $substring)
    }
`;

export const GET_MOVIES_MATCHING_TITLES = gql`
    query SearchMoviesByTitles($titles: [String]!) {
        searchMoviesByTitles(titles: $titles) {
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
