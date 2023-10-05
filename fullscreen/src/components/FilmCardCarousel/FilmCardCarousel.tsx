import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import FilmList from "../FilmList/FilmList";
import "bootstrap/dist/css/bootstrap.min.css";
import "./FilmCardCarousel.css";

interface CarouselProps {
    movies: Movie[];
}

const ControlledCarousel = ({ movies }: CarouselProps) => {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };

    const items = [];

    for (let i = 0; i < movies.length; i += 4) {
        // Create a Carousel.Item for each group of three movies
        const carouselItem = (
            <Carousel.Item key={i}>
                <FilmList movies={movies.slice(i, i + 4)} />
            </Carousel.Item>
        );
        items.push(carouselItem);
    }

    return (
        <Carousel
            interval={null}
            slide={false}
            activeIndex={index}
            onSelect={handleSelect}
            data-bs-theme="dark"
        >
            {items}
        </Carousel>
    );
};

export default ControlledCarousel;
