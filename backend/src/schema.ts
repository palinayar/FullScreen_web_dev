const Movie = require("./models/movie").Movies;
import { gql } from "graphql-tag";
import db from "./db/conn";
import { Types } from "mongoose";

export const typeDefs = gql`
    type Movie {
        _id: ID
        Poster_Link: String
        Series_Title: String
        Released_Year: Int
        Runtime: String
        Genre: String
        IMDB_Rating: Float
        Overview: String
        Director: String
        Star1: String
        Star2: String
        Star3: String
        Star4: String
        No_of_Votes: Int
    }

    type Query {
        getMovies: [Movie]
        getMovie(id: ID!): Movie
        searchMovieByTitle(title: String!): Movie
        searchMoviesBySubstring(
            substring: String!
            sortParam: [String]!
            genre: String!
            displayCount: Int!
        ): [Movie]
        searchMoviesByTitles(titles: [String]!): [Movie]
    }
    type Mutation {
        addMovie(
            _id: ID
            Poster_Link: String
            Series_Title: String
            Released_Year: Int
            Runtime: String
            Genre: String
            IMDB_Rating: Float
            Overview: String
            Director: String
            Star1: Float
            Star2: Float
            Star3: Float
            Star4: Float
            No_of_Votes: Int
        ): Movie
        updateMovie(
            id: ID!
            _id: ID
            Poster_Link: String
            Series_Title: String
            Released_Year: Int
            Runtime: String
            Genre: String
            IMDB_Rating: Float
            Overview: String
            Director: String
            Star1: Float
            Star2: Float
            Star3: Float
            Star4: Float
            No_of_Votes: Int
        ): Movie
        deleteMovie(id: ID!): Movie
    }
`;

const dbConnection = db;

export const resolvers = {
    Query: {
        getMovies: async () => {
            const collection = dbConnection.collection("movies");
            return await collection.find({}).toArray();
        },
        getMovie: async (_, { id }) => {
            const collection = dbConnection.collection("movies");
            const query = { _id: new Types.ObjectId(id) };
            return await collection.findOne(query);
        },
        searchMovieByTitle: async (_, { title }) => {
            const collection = dbConnection.collection("movies");
            const query = { Series_Title: { $regex: title, $options: "i" } };
            return await collection.findOne(query);
        },
        searchMoviesBySubstring: async (
            _,
            { substring, sortParam, genre, displayCount }
        ) => {
            const collection = dbConnection.collection("movies");

            if (genre == "None") {
                genre = "";
            }

            const result = await collection
                .find({
                    $and: [
                        {
                            $or: [
                                {
                                    Series_Title: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                {
                                    Star1: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                {
                                    Star2: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                {
                                    Star3: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                {
                                    Star4: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                {
                                    Director: {
                                        $regex: new RegExp(substring, "i"),
                                    },
                                },
                                { Released_Year: parseInt(substring) },
                            ],
                        },
                        { Genre: { $regex: new RegExp(genre, "i") } },
                    ],
                })
                .sort([sortParam])
                .limit(displayCount)
                .toArray();

            return result;
        },

        searchMoviesByTitles: async (_, { titles }) => {
            const collection = dbConnection.collection("movies");
            const query = {
                Series_Title: {
                    $in: titles.map((title) => new RegExp(title, "i")),
                },
            };
            return await collection.find(query).toArray();
        },
    },
    Mutation: {
        addMovie: (parent, args) => {
            const movie = new Movie(args);
            return movie.save();
        },
        updateMovie: async (parent, args) => {
            if (!args.id) return null;

            const updatedMovie = await Movie.findOneAndUpdate(
                { _id: args.id },
                { $set: args },
                { new: true }
            );

            if (!updatedMovie) {
                throw new Error("Movie not found or update failed");
            }

            return updatedMovie;
        },
    },
};
