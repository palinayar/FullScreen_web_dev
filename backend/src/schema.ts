import { MovieModel, IMovie } from "./models/movie";
import { UserModel } from "./models/user";
import { FavoriteListModel } from "./models/favorites";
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
        favoriteList: FavoriteList
    }

    type FavoriteList {
        _id: ID!
        user: User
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
        user(userId: ID!): User
        favoriteList(userId: ID!): FavoriteList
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

        createUser(input: UserInput): User
        updateUser(id: ID!, input: UserInput): User
        deleteUser(id: ID!): Boolean
        addMovieToFavoriteList(userId: ID!, movieId: ID!): FavoriteList
        removeMovieFromFavoriteList(userId: ID!, movieId: ID!): FavoriteList
    }

    input UserInput {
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
        ): Promise<Array<IMovie> | null> => {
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

        searchMoviesByTitles: async (
            _,
            { titles }
        ): Promise<Array<IMovie> | null> => {
            const query = {
                Series_Title: {
                    $in: titles.map((title) => new RegExp(title, "i")),
                },
            };
            return await MovieModel.find(query).lean();
        },

        user: async (_, { userId }) => {
            try {
                if (!userId) {
                    console.log("No user ID provided");
                    throw new Error("No user ID provided");
                }

                const user = await UserModel.findById(userId).lean();

                return user;
            } catch (error) {
                console.error(
                    `Error fetching user with ID: ${userId}; Error:`,
                    error
                );
            }
        },
    },

    User: {
        favoriteList: async (parent) => {
            if (!parent.favoriteListId) {
                console.log(
                    `Favorite list ID not found for user... ID: ${parent.favoriteListId}`
                );
            }
            try {
                const favoriteList = await FavoriteListModel.findById(
                    parent.favoriteListId
                )
                    .populate("movies")
                    .lean();
                if (!favoriteList) {
                    console.log(
                        `Favorite list not found with ID: ${parent.favoriteListId}`
                    );
                }
                return favoriteList;
            } catch (error) {
                console.error(
                    `Error fetching favorite list with ID: ${parent.favoriteListId}; Error:`,
                    error
                );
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
        createUser: async (_, { input }) => {
            // Create a new user
            const user = new UserModel(input);
            const savedUser = await user.save();
            return savedUser;
        },

        updateUser: async (_, { id, input }) => {
            const updatedUser = await UserModel.findByIdAndUpdate(id, input, {
                new: true,
            }).lean();
            if (!updatedUser) {
                throw new Error("No user found with this ID");
            }
            return updatedUser;
        },

        addMovieToFavoriteList: async (_, { userId, movieId }) => {
            try {
                const user = await UserModel.findById(userId);
                const favoriteListId = user.favoriteListId;
                console.log(favoriteListId);
                const favoriteList = await FavoriteListModel.findById(
                    favoriteListId
                );

                if (favoriteList && !favoriteList.movies.includes(movieId)) {
                    favoriteList.movies.push(movieId);
                    await favoriteList.save();
                }
                return favoriteList;
            } catch (error) {
                console.error("Error adding movie to favorite list:", error);
                throw new Error("Error adding movie to favorite list");
            }
        },
        removeMovieFromFavoriteList: async (_, { userId, movieId }) => {
            try {
                const user = await UserModel.findById(userId);
                const favoriteListId = user.favoriteListId;
                const favoriteList = await FavoriteListModel.findById(
                    favoriteListId
                );

                if (favoriteList && favoriteList.movies.includes(movieId)) {
                    const index = favoriteList.movies.indexOf(movieId);
                    const removedMovie = favoriteList.movies.splice(index, 1);
                    console.log(removedMovie);
                    await favoriteList.save();
                }
                return favoriteList;
            } catch (error) {
                console.error(
                    "Error removing movie from favorite list:",
                    error
                );
                throw new Error("Error removing movie from favorite list");
            }
        },
    },
};
