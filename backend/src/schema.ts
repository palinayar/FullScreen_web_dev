// External imports
import { gql } from "graphql-tag";
import mongoose from "mongoose";

// Internal imports
import { MovieModel, IMovie } from "./models/movie";
import { IUser, UserModel } from "./models/user";
import { FavoriteListModel, IFavoriteList } from "./models/favorites";

type Condition =
    | { Series_Title: { $regex: RegExp } }
    | { Star1: { $regex: RegExp } }
    | { Star2: { $regex: RegExp } }
    | { Star3: { $regex: RegExp } }
    | { Star4: { $regex: RegExp } }
    | { Director: { $regex: RegExp } }
    | { Released_Year: number };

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
            genre: [String]!
            displayCount: Int!
        ): [Movie]
        getMatchingGenres(substring: String!): [String]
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
        /**
         * Finds and returns all movies in the database
         *
         * @returns JavaScipt object containing a list of Movie objects
         */
        getMovies: async (): Promise<Array<IMovie> | string> => {
            try {
                return await MovieModel.find({}).lean();
            } catch (error) {
                console.error("Error fetching movies:", error);
                return "Failed to fetch movies";
            }
        },

        /**
         * Find and return movie with given ID
         *
         * @param id database ID of a movie
         * @returns JavaScipt object containing a Movie object with id matching id parameter
         */
        getMovie: async (
            _,
            { id }: mongoose.Types.ObjectId
        ): Promise<IMovie | string> => {
            try {
                const movie = await MovieModel.findById(id).lean();
                if (!movie) return "Movie not found";
                return movie;
            } catch (error) {
                console.error(`Error fetching movie with ID ${id}:`, error);
                return "Failed to fetch movie";
            }
        },

        /**
         * Finds and returns a movie with a given title
         *
         * @param title title of movie to find
         * @returns JavaScipt object containing a Movie object with title matching the title parameter
         */
        searchMovieByTitle: async (_, { title }): Promise<IMovie | string> => {
            try {
                const movie = await MovieModel.findOne({
                    Series_Title: { $regex: title, $options: "i" },
                }).lean();
                if (!movie) return "Movie not found";
                return movie;
            } catch (error) {
                console.error("Error searching movie by title:", error);
                return "Failed to search movie by title";
            }
        },

        /**
         * Find and return all movies with director, actor, release year, or title containing
         * substring, and containing genre, sorted
         *
         * @param substring string to search matches for
         * @param sortParam type of sort for matches
         * @param genre array of genres to filter matches by
         * @param displayCount number of movies to be retreived
         * @returns JavaScipt object containing a list of Movie objects matching the given parameters
         */
        searchMoviesBySubstring: async (
            _,
            { substring, sortParam, genre, displayCount }
        ): Promise<Array<IMovie> | string> => {
            try {
                const regex = new RegExp(substring, "i");
                const orConditions: Condition[] = [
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
                    });
                }

                const queryConditions =
                    genre.length > 0
                        ? {
                              $and: [
                                  { $or: orConditions },
                                  {
                                      Genre: {
                                          $in: genre.map(
                                              (genre: string) =>
                                                  new RegExp(genre, "i")
                                          ),
                                      },
                                  },
                              ],
                          }
                        : { $or: orConditions }; // Skip genre filtering if genre is empty

                const result = await MovieModel.find(queryConditions)
                    .sort([sortParam])
                    .limit(displayCount)
                    .lean();
                return result;
            } catch (error) {
                console.error("Error searching movies by substring:", error);
                return "Failed to search movies by substring";
            }
        },

        /**
         * Find and return unique genres of movies with director, actor, release year, or title containing
         * substring
         *
         * @param substring string to search matches for
         * @returns Array of unique genres matching the given parameters
         */
        getMatchingGenres: async (
            _,
            { substring }
        ): Promise<string[] | string> => {
            try {
                const regex = new RegExp(substring, "i");
                const orConditions: Condition[] = [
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
                    });
                }

                const queryConditions = { $or: orConditions };

                const result = await MovieModel.find(queryConditions).lean();

                // Extract unique genres from the result
                const genres = Array.from(
                    new Set(
                        result.reduce((acc, movie) => {
                            if (movie.Genre && movie.Genre.length > 0) {
                                // Split each genre string into individual genres
                                const individualGenres = movie.Genre.split(
                                    ","
                                ).map((genre) => genre.trim());
                                acc = acc.concat(individualGenres);
                            }
                            return acc;
                        }, [])
                    )
                );

                return genres;
            } catch (error) {
                console.error("Error getting matching genres:", error);
                return "Failed to get matching genres";
            }
        },

        /**
         * Finds and returns movies in the database with titles requested
         *
         * @param titles List of strings (case insensitively) matching movies in the database
         * @returns JavaScipt object containing a list of Movie objects corresponding to the titles
         */
        searchMoviesByTitles: async (
            _,
            { titles }
        ): Promise<Array<IMovie> | string> => {
            try {
                const query = {
                    Series_Title: {
                        $in: titles.map(
                            (title: string) => new RegExp(title, "i")
                        ),
                    },
                };
                return await MovieModel.find(query).lean();
            } catch (error) {
                console.error("Error searching movies by titles:", error);
                return "Failed to search movies by titles";
            }
        },

        /**
         * Retrieves user information based on the provided user ID
         *
         * @param userId Unique identifier of the user
         * @returns IUser object containing user information
         */
        user: async (_, { userId }): Promise<IUser | string> => {
            try {
                if (!userId) throw new Error("No user ID provided");

                const user = await UserModel.findById(userId).lean();
                if (!user) throw new Error(`User not found with ID: ${userId}`);
                return user;
            } catch (error) {
                console.error("Error fetching user:", error);
                return "Failed to fetch user";
            }
        },
    },

    User: {
        /**
         * Retrieves the favorite movie list of a user
         *
         * @param parent Object containing the favoriteListId of the user
         * @returns IFavoriteList object containing the favorite list of the user
         */
        favoriteList: async (parent): Promise<IFavoriteList | string> => {
            try {
                if (!parent.favoriteListId) {
                    throw new Error(
                        `Favorite list ID not found for user with ID: ${parent._id}`
                    );
                }
                const favoriteList = await FavoriteListModel.findById(
                    parent.favoriteListId
                )
                    .populate("movies")
                    .lean();
                if (!favoriteList) {
                    throw new Error(
                        `Favorite list not found with ID: ${parent.favoriteListId}`
                    );
                }
                return favoriteList;
            } catch (error) {
                console.error("Error fetching favorite list:", error);
                return "Failed to fetch favorite list";
            }
        },
    },

    Mutation: {
        /**
         * Adds a new movie to the database
         *
         * @param args Movie details to be added
         * @returns IMovie of the newly created movie
         */
        addMovie: async (_, args): Promise<IMovie | string> => {
            try {
                const movie = new MovieModel(args);
                return await movie.save();
            } catch (error) {
                console.error("Error adding movie:", error);
                return "Failed to add movie";
            }
        },

        /**
         * Updates an existing movie based on its ID
         *
         * @param args Object containing movie ID and updated information
         * @returns IMovie object of the updated movie
         */
        updateMovie: async (_, args): Promise<IMovie | string> => {
            try {
                if (!args.id) throw new Error("No movie ID provided");

                const updatedMovie = await MovieModel.findOneAndUpdate(
                    { _id: args.id },
                    { $set: args },
                    { new: true }
                ).lean();

                if (!updatedMovie)
                    throw new Error("Movie not found or update failed");
                return updatedMovie;
            } catch (error) {
                console.error("Error updating movie:", error);
                return "Failed to update movie";
            }
        },

        /**
         * Deletes a movie from the database based on its ID
         *
         * @param id ID of the movie to be deleted
         * @returns Boolean indicating success or failure of deletion
         */

        deleteMovie: async (_, { id }): Promise<boolean | string> => {
            try {
                const deletedMovie = await MovieModel.findByIdAndDelete(id);
                if (!deletedMovie)
                    throw new Error("No movie found with this ID");
                return true;
            } catch (error) {
                console.error("Error deleting movie:", error);
                return "Failed to delete movie";
            }
        },

        /**
         * Creates a new user
         *
         * @param input User details to be added
         * @returns IUser object of the newly created user
         */
        createUser: async (_, { input }): Promise<IUser | string> => {
            try {
                const user = new UserModel(input);
                return await user.save();
            } catch (error) {
                console.error("Error creating user:", error);
                return "Failed to create user";
            }
        },

        /**
         * Updates an existing user based on their ID
         *
         * @param id ID of the user to be updated
         * @param input Object containing updated user information
         * @returns IUser object of the updated user
         */
        updateUser: async (_, { id, input }): Promise<IUser | string> => {
            try {
                if (!id) throw new Error("No user ID provided");

                const updatedUser = await UserModel.findByIdAndUpdate(
                    id,
                    input,
                    {
                        new: true,
                    }
                ).lean();
                if (!updatedUser) throw new Error("No user found with this ID");
                return updatedUser;
            } catch (error) {
                console.error("Error updating user:", error);
                return "Failed to update user";
            }
        },

        /**
         * Adds a movie to a user's favorite list
         *
         * @param userId ID of the user
         * @param movieId ID of the movie to be added
         * @returns IFacoriteList object of the updated favorite list
         */
        addMovieToFavoriteList: async (
            _,
            { userId, movieId }
        ): Promise<IFavoriteList | string> => {
            try {
                const user = await UserModel.findById(userId);
                const favoriteListId = user.favoriteListId;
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
                return "Failed to add movie to favorite list";
            }
        },

        /**
         * Removes a movie from a user's favorite list
         *
         * @param userId ID of the user
         * @param movieId ID of the movie to be removed
         * @returns IFacoriteList object of the updated favorite list
         */
        removeMovieFromFavoriteList: async (
            _,
            { userId, movieId }
        ): Promise<IFavoriteList | string> => {
            try {
                const user = await UserModel.findById(userId);
                const favoriteListId = user.favoriteListId;
                const favoriteList = await FavoriteListModel.findById(
                    favoriteListId
                );

                if (favoriteList && favoriteList.movies.includes(movieId)) {
                    const index = favoriteList.movies.indexOf(movieId);
                    favoriteList.movies.splice(index, 1);
                    await favoriteList.save();
                }
                return favoriteList;
            } catch (error) {
                console.error(
                    "Error removing movie from favorite list:",
                    error
                );
                return "Failed to remove movie from favorite list";
            }
        },
    },
};
