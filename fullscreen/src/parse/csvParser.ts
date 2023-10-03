import Papa, { ParseResult } from "papaparse";
import { useEffect, useState } from "react";

/**
 * Reads and parses csv dataset
 *
 * @returns the CSV file parsed as json objects of type Movie
 */
const useReadCSV = () => {
    const [movieData, setMovieData] = useState<Movie[] | undefined>([]);

    useEffect(() => {
        const getCSV = async () => {
            try {
                const response = await fetch("/mockDataset/imdb_top_1000.csv");
                const text = await response.text();
                Papa.parse(text, {
                    header: true,
                    skipEmptyLines: true,
                    delimiter: ",",
                    dynamicTyping: true,
                    complete: (results: ParseResult<Movie>) => {
                        setMovieData(results.data);
                    },
                });
            } catch (error) {
                console.error("Error fetching or parsing CSV:", error);
            }
        };

        getCSV();
    }, []);

    return movieData;
};

export default useReadCSV;
