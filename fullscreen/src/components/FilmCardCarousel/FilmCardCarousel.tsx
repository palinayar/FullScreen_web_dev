import { useState, useEffect } from "react";
import Carousel from "react-bootstrap/Carousel";
import FilmList from "../FilmList/FilmList";
import "bootstrap/dist/css/bootstrap.min.css";
import "./FilmCardCarousel.css";

interface CarouselProps {
    movies: Movie[];
}

const ControlledCarousel = ({ movies }: CarouselProps) => {
    const [index, setIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(4);

    useEffect(() => {
        const updateCardsPerView = () => {
            const windowWidth = window.innerWidth;
            if (windowWidth < 550) {
                setCardsPerView(1);
            } else if (windowWidth <= 768) {
                setCardsPerView(2);
            } else if (windowWidth < 1000) {
                setCardsPerView(3);
            } else {
                setCardsPerView(4);
            }
        };

        // Initialize cardsPerView based on initial window size
        updateCardsPerView();

        // Update cardsPerView on resize
        window.addEventListener("resize", updateCardsPerView);
        return () => {
            window.removeEventListener("resize", updateCardsPerView);
        };
    }, []);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };

    const items = [];

    for (let i = 0; i < movies.length; i += cardsPerView) {
        const carouselItem = (
            <Carousel.Item key={i} className="film-carousel-item">
                <FilmList movies={movies.slice(i, i + cardsPerView)} />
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
            data-bs-theme="white"
        >
            {items}
        </Carousel>
    );
};

export default ControlledCarousel;
