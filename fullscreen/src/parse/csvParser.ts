import Papa from "papaparse";
import { useEffect, useState } from "react";

/**
 * Reads and parses csv dataset
 *
 * @returns the CSV file parsed as json objects of type Movie
 */
const useReadCSV = () => {
    const [movieData, setMovieData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown | null>(null);

    useEffect(() => {
        const getCSV = async () => {
            try {
                const response = await fetch("/mockDataset/imdb_top_1000.csv");
                const text = await response.text();
                const parsedResult = Papa.parse(text, {
                    header: true,
                    skipEmptyLines: true,
                    delimiter: ",",
                    dynamicTyping: true,
                });

                if (parsedResult.data) {
                    // Manually map the parsed data to the Movie type
                    const mappedData: Movie[] = parsedResult.data.map(
                        (item: any) => ({
                            posterLink: item.Poster_Link,
                            title: item.Series_Title,
                            releaseYear: item.Released_Year,
                            certificate: item.Certificate,
                            runtime: item.Runtime,
                            genre: item.Genre,
                            rating: item.IMDB_Rating,
                            summary: item.Overview,
                            metaScore: item.Meta_score,
                            director: item.Director,
                            star1: item.Star1,
                            star2: item.Star2,
                            star3: item.Star3,
                            star4: item.Star4,
                            numOfVotes: item.No_of_Votes,
                            gross: item.Gross,
                        })
                    );

                    setMovieData(mappedData);
                }
            } catch (error) {
                console.error("Error fetching or parsing CSV:", error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        getCSV();
    }, []);

    return { movieData, loading, error };
};

export default useReadCSV;
