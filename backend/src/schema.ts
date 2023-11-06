import { MovieModel, IMovie } from "./models/movie";
import { UserModel, IUser } from "./models/user";
import { FavoriteListModel } from "./models/favorites";
import mongoose from "mongoose";
import { gql } from "graphql-tag";

export const typeDefs = gql`
    type Movie {
        _id: ID!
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

    type User {
        _id: ID!
        name: String
        email: String
        age: Int
        favoriteListId: ID
    }

    type FavoriteList {
        _id: ID!
        userID: User!
        movies: [Movie!]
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
        getUser(userId: ID!): User
    }
    type Mutation {
        addMovie(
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
        ): Movie
        updateMovie(
            _id: ID!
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
        ): Movie
        deleteMovie(id: ID!): Boolean
        createUser(name: String, email: String, age: Int): User
        updateUser(id: ID!, edits: EditUserInput): User
        deleteUser(id: ID!): Boolean
    }

    input EditUserInput {
        name: String
        email: String
        age: Int
    }
`;

export const resolvers = {
    Query: {
        getMovies: async (): Promise<Array<IMovie>> => {
            return await MovieModel.find({}).lean();
        },
        getMovie: async (_, { id }): Promise<IMovie | null> => {
            return await MovieModel.findById(id).lean();
        },
        searchMovieByTitle: async (_, { title }): Promise<IMovie | null> => {
            return await MovieModel.findOne({
                Series_Title: { $regex: title, $options: "i" },
            }).lean();
        },

        searchMoviesBySubstring: async (
            _,
            { substring, sortParam, genre, displayCount }
        ) => {
            if (genre == "None") {
                genre = "";
            }

            const regex = new RegExp(substring, "i");
            const orConditions = [
                { Series_Title: { $regex: regex } },
                { Star1: { $regex: regex } },
                { Star2: { $regex: regex } },
                { Star3: { $regex: regex } },
                { Star4: { $regex: regex } },
                { Director: { $regex: regex } },
            ];

            // Check if substring is not empty and is numeric
            if (substring && !isNaN(substring)) {
                orConditions.push({
                    Released_Year: parseInt(substring, 10),
                } as any);
            }

            const result = await MovieModel.find({
                $and: [
                    { $or: orConditions },
                    { Genre: { $regex: new RegExp(genre, "i") } },
                ],
            })
                .sort([sortParam])
                .limit(displayCount)
                .lean();

            return result;
        },

        searchMoviesByTitles: async (_, { titles }) => {
            const query = {
                Series_Title: {
                    $in: titles.map((title) => new RegExp(title, "i")),
                },
            };
            return await MovieModel.find(query).lean();
        },
    },

    User: {
        favoriteListId: async (parent: IUser): Promise<IMovie[] | []> => {
            if (
                !parent.favoriteListId ||
                !(parent.favoriteListId instanceof mongoose.Types.ObjectId)
            ) {
                return [];
            }

            try {
                const favoriteList = await FavoriteListModel.findById(
                    parent.favoriteListId
                )
                    .populate<{ movies: IMovie[] }>({
                        path: "movies",
                        select: "Poster_Link Series_Title Released_Year -_id",
                        model: "Movie",
                        options: { lean: true },
                    })
                    .lean(); // Convert the top-level document to a plain object

                return favoriteList ? favoriteList.movies : [];
            } catch (error) {
                console.error("Error fetching favorite movies:", error);
                throw new Error("Error fetching favorite movies");
            }
        },
    },
    Mutation: {
        addMovie: (_, args): Promise<IMovie> => {
            const movie = new MovieModel(args);
            return movie.save();
        },
        updateMovie: async (_, args): Promise<IMovie> => {
            if (!args.id) return null;

            const updatedMovie = await MovieModel.findOneAndUpdate(
                { _id: args.id },
                { $set: args },
                { new: true }
            ).lean();

            if (!updatedMovie) {
                throw new Error("Movie not found or update failed");
            }

            return updatedMovie;
        },
        deleteMovie: async (_, { id }): Promise<boolean> => {
            const deletedMovie = await MovieModel.findByIdAndDelete(id);
            if (!deletedMovie) {
                throw new Error("No movie found with this ID");
            }
            return true; // If the movie was deleted, return true
        },
        createUser: async (_, { name, email, age }): Promise<IUser> => {
            // Create a new user
            const user = new UserModel({ name, email, age });
            const savedUser = await user.save();
            return savedUser;
        },

        updateUser: async (_, { id, edits }): Promise<IUser | null> => {
            const updatedUser = await UserModel.findByIdAndUpdate(id, edits, {
                new: true,
            }).lean();
            if (!updatedUser) {
                throw new Error("No user found with this ID");
            }
            return updatedUser;
        },
    },
};
