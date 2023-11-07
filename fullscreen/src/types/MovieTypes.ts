export type Movie = {
    posterLink: string;
    title: string;
    releaseYear: number;
    certificate: string;
    runtime: string;
    genre: string;
    rating: number;
    summary: string;
    director: string;
    star1: string;
    star2: string;
    star3: string;
    star4: string;
    numOfVotes: number;
};

export type RawMovieData = {
    _id: string;
    Poster_Link: string;
    Series_Title: string;
    Released_Year: number;
    Runtime: string;
    Genre: string;
    IMDB_Rating: number;
    Overview: string;
    Meta_score: number;
    Director: string;
    Star1: string;
    Star2: string;
    Star3: string;
    Star4: string;
    No_of_Votes: number;
};

export type UserInput = {
    name: string;
    email: string;
    age: number;
};

export type User = {
    _id: string;
    name: string;
    email: string;
    age: number;
    favoriteListId: string;
};
