// External imports
import { useState, useEffect } from "react";

// Internal imports
import Carousel from "react-bootstrap/Carousel";
import MovieList from "../MovieList/MovieList";
import { Movie } from "../../types/MovieTypes";

// CSS imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./MovieCardCarousel.css";

interface CarouselProps {
    movies: Movie[];
}

/**
 * `ControlledCarousel` is a responsive component that displays movies in a carousel format.
 * The number of movie cards displayed adapts to the screen width, providing an optimized
 * viewing experience across various device sizes.
 *
 * @param {Movie[]} movies - Array of movie objects to be displayed in the carousel.
 */
const ControlledCarousel = ({ movies }: CarouselProps) => {
    const [index, setIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(4);

    useEffect(() => {
        /**
         * Adjusts the number of movie cards displayed per carousel view based on the window width.
         */
        const updateCardsPerView = () => {
            const windowWidth = window.innerWidth;
            if (windowWidth < 840) {
                setCardsPerView(3);
            } else if (windowWidth <= 1045) {
                setCardsPerView(4);
            } else if (windowWidth < 1220) {
                setCardsPerView(5);
            } else {
                setCardsPerView(6);
            }
        };

        updateCardsPerView();
        window.addEventListener("resize", updateCardsPerView);
        return () => {
            window.removeEventListener("resize", updateCardsPerView);
        };
    }, []);

    /**
     * Updates the active carousel index when a carousel indicator or navigation arrow is clicked.
     * @param {number} selectedIndex - The index of the new active carousel item.
     */
    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };

    // Generate carousel items, each containing a set of movies to be displayed in a single carousel view.
    const items = [];
    for (let i = 0; i < movies.length; i += cardsPerView) {
        items.push(
            <Carousel.Item key={i} data-test="carousel-list">
                <MovieList movies={movies.slice(i, i + cardsPerView)} />
            </Carousel.Item>
        );
    }

    return (
        <Carousel
            interval={null}
            slide={false}
            activeIndex={index}
            onSelect={handleSelect}
            data-bs-theme="white"
            data-test="carousel"
        >
            {items}
        </Carousel>
    );
};

export default ControlledCarousel;
