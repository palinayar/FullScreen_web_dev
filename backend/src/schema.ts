// External imports
import { gql } from "graphql-tag";

// Internal imports
import { MovieModel, IMovie } from "./models/movie";
import { UserModel } from "./models/user";
import { FavoriteListModel } from "./models/favorites";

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
        getMovies: async (): Promise<Array<IMovie>> => {
            return await MovieModel.find({}).lean();
        },

        /**
         * Find and return movie with given ID
         *
         * @param id database ID of a movie
         * @returns JavaScipt object containing a Movie object with id matching id parameter
         */
        getMovie: async (_: any, { id }: any): Promise<IMovie | null> => {
            return await MovieModel.findById(id).lean();
        },

        /**
         * Finds and returns a movie with a given title
         *
         * @param title title of movie to find
         * @returns JavaScipt object containing a Movie object with title matching the title parameter
         */
        searchMovieByTitle: async (_, { title }): Promise<IMovie | null> => {
            return await MovieModel.findOne({
                Series_Title: { $regex: title, $options: "i" },
            }).lean();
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
        ): Promise<Array<IMovie> | null> => {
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
        },

        /**
         * Find and return unique genres of movies with director, actor, release year, or title containing
         * substring
         *
         * @param substring string to search matches for
         * @returns Array of unique genres matching the given parameters
         */
        getMatchingGenres: async (_, { substring }): Promise<string[]> => {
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

            const queryConditions = { $or: orConditions };

            const result = await MovieModel.find(queryConditions).lean();

            // Extract unique genres from the result
            const genres = Array.from(
                new Set(
                    result.reduce((acc, movie) => {
                        if (movie.Genre && movie.Genre.length > 0) {
                            // Split each genre string into individual genres
                            const individualGenres = movie.Genre.split(",").map(
                                (genre) => genre.trim()
                            );
                            acc = acc.concat(individualGenres);
                        }
                        return acc;
                    }, [])
                )
            );

            return genres;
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
        ): Promise<Array<IMovie> | null> => {
            const query = {
                Series_Title: {
                    $in: titles.map((title: string) => new RegExp(title, "i")),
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
