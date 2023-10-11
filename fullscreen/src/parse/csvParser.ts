import Papa from "papaparse";
import { useEffect, useState } from "react";
import { Movie, RawMovieData } from "../types/MovieTypes";

/**
 * A custom React hook that reads and parses a CSV file, converting it to a
 * JSON format. It assumes the file contains data describing movies.
 *
 * @returns An object containing:
 * - movieData: an array of Movie objects parsed from the CSV file.
 * - loading: a boolean indicating if the data is still being loaded.
 * - error: any error that occurred during fetching or parsing the data.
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
                    const mappedData: Movie[] =
                        /*
                        Decided not to implement a type guard here
                        since we will switch it out for a database
                        later on    
                    */
                        (parsedResult.data as unknown as RawMovieData[]).map(
                            (item: RawMovieData) => ({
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
                                star1: item.Star1.toString(),
                                star2: item.Star2.toString(),
                                star3: item.Star3.toString(),
                                star4: item.Star4.toString(),
                                numOfVotes: item.No_of_Votes,
                                gross: item.Gross,
                            })
                        );

                    setMovieData(mappedData);
                }
            } catch (error) {
                // Log and set any error that occurs during the fetch/parse process
                console.error("Error fetching or parsing CSV:", error);
                setError(error);
            } finally {
                // Update the loading state to false, as loading has completed
                setLoading(false);
            }
        };

        // Invoke the async function to get and parse the CSV
        getCSV();
    }, []);

    // Return the movieData, loading, and error states for component usage
    return { movieData, loading, error };
};

export default useReadCSV;
