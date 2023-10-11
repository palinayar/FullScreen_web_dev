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
    Poster_Link: string;
    Series_Title: string;
    Released_Year: number;
    Certificate: string;
    Runtime: string;
    Genre: string;
    IMDB_Rating: number;
    Overview: string;
    Meta_score: number;
    Director: string;
    Star1: number;
    Star2: number;
    Star3: number;
    Star4: number;
    No_of_Votes: number;
    Gross: number;
};
