import mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    _id: String,
    Poster_Link: String,
    Series_Title: String,
    Released_Year: Number,
    Runtime: String,
    Genre: String,
    IMDB_Rating: Number,
    Overview: String,
    Director: String,
    Star1: Number,
    Star2: Number,
    Star3: Number,
    Star4: Number,
    No_of_Votes: Number,
});

const Movie = mongoose.model("Movie", movieSchema);

module.exports = { Movie, movieSchema };
