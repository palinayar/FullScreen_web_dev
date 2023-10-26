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
        searchMoviesBySubstring(substring: String!): Movie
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
            return collection.find({}).toArray();
        },
        getMovie: async (_, { id }) => {
            const collection = dbConnection.collection("movies");
            const query = { _id: new Types.ObjectId(id) };
            return collection.findOne(query);
        },
        searchMovieByTitle: async (_, { title }) => {
            const collection = dbConnection.collection("movies");
            const query = { Series_Title: title };
            return collection.findOne(query);
        },
        searchMoviesBySubstring: async (_, { substring }) => {
            const collection = dbConnection.collection("movies");
            const query = {
                Series_Title: { $regex: substring, $options: "i" },
            };
            return collection.find(query).toArray();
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
