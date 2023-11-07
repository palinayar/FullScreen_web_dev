import { gql } from "@apollo/client";

export const GET_FAVORITE_MOVIES = gql`
    query User($userId: ID!) {
        user(userId: $userId) {
            favoriteList {
                _id
                movies {
                    _id
                    Star4
                    Star3
                    Star2
                    Star1
                    Series_Title
                    Runtime
                    Poster_Link
                    Released_Year
                    Overview
                    No_of_Votes
                    IMDB_Rating
                    Genre
                    Director
                }
            }
        }
    }
`;

export const ADD_MOVIE_TO_FAVORITE_LIST = gql`
    mutation AddMovieToFavoriteList($userId: ID!, $movieId: ID!) {
        addMovieToFavoriteList(userId: $userId, movieId: $movieId) {
            _id
            movies {
                _id
            }
        }
    }
`;

export const REMOVE_MOVIE_FROM_FAVORITE_LIST = gql`
    mutation RemoveMovieFromFavoriteList($userId: ID!, $movieId: ID!) {
        removeMovieFromFavoriteList(userId: $userId, movieId: $movieId) {
            _id
            movies {
                _id
            }
        }
    }
`;
