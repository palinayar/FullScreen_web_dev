import mongoose from "mongoose";
import { Schema, Model } from "mongoose";

interface IMovie {
    _id: Schema.Types.ObjectId;
    Poster_Link: string;
    Series_Title: string;
    Released_Year: number;
    Runtime: string;
    Genre: string;
    IMDB_Rating: number;
    Overview: string;
    Director: string;
    Star1: string;
    Star2: string;
    Star3: string;
    Star4: string;
    No_of_Votes: number;
}

// Movie Mongoose Document
interface MovieDocument extends Document, IMovie {}

const movieSchema = new Schema<MovieDocument>({
    Poster_Link: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: function (v) {
                return /^(https?:\/\/.*\.(?:png|jpg|jpeg))$/i.test(v);
            },
            message: (props) => `${props.value} is not a valid poster URL!`,
        },
    },
    Series_Title: {
        type: String,
        required: true,
        trim: true,
    },
    Released_Year: {
        type: Number,
        required: true,
        min: [1900, "The year must be after 1899"],
        max: [new Date().getFullYear(), "The year must not be in the future"],
    },
    Runtime: {
        type: String,
        required: true,
        trim: true,
        match: [/^\d+\smin$/, "Invalid runtime format"],
    },
    Genre: {
        type: String,
        required: true,
        trim: true,
    },
    IMDB_Rating: {
        type: Number,
        required: true,
        min: 0,
        max: 10,
    },
    Overview: {
        type: String,
        required: true,
    },
    Director: {
        type: String,
        required: true,
        trim: true,
    },
    Star1: {
        type: String,
        trim: true,
    },
    Star2: {
        type: String,
        trim: true,
    },
    Star3: {
        type: String,
        trim: true,
    },
    Star4: {
        type: String,
        trim: true,
    },
    No_of_Votes: {
        type: Number,
        required: true,
    },
});

const MovieModel: Model<MovieDocument> = mongoose.model(
    "Movie",
    movieSchema,
    "movies"
);

export { MovieModel, movieSchema, IMovie, MovieDocument };
