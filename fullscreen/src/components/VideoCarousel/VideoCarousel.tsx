// External imports
import { Carousel } from "react-bootstrap";
import { useState } from "react";

// Internal imports
import videoFile1 from "../../assets/videos/LegoBatman.mp4";
import videoFile2 from "../../assets/videos/ForrestGump.mp4";
import videoFile3 from "../../assets/videos/AvengersInfinityWar.mp4";
import videoFile4 from "../../assets/videos/Coco.mp4";
import videoFile5 from "../../assets/videos/AboutTime.mp4";
import videoFile6 from "../../assets/videos/RainMan.mp4";
import videoFile7 from "../../assets/videos/LittleMissSunshine.mp4";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import { trailerTitles } from "../../utilities/staticCode";

// CSS imports
import "./VideoCarousel.css";

/**
 * VideoCarousel Component
 *
 * A carousel component that displays movie trailers using a VideoPlayer.
 *
 * @component
 * @returns The rendered VideoCarousel component.
 */
const VideoCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMuted, setIsMuted] = useState(true);

    const movieTrailers = [
        videoFile1,
        videoFile2,
        videoFile3,
        videoFile4,
        videoFile5,
        videoFile6,
        videoFile7,
    ];
    const titles = trailerTitles;

    //Handles the selection of a carousel item.
    const handleSelect = (selectedIndex: number) => {
        setActiveIndex(selectedIndex);
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    const handleVideoEnd = () => {
        const nextIndex = (activeIndex + 1) % movieTrailers.length;
        setActiveIndex(nextIndex);
    };

    return (
        <Carousel
            className="carousel"
            activeIndex={activeIndex}
            onSelect={handleSelect}
            interval={null}
        >
            {movieTrailers.map((videoSrc, index) => (
                <Carousel.Item key={index}>
                    <VideoPlayer
                        src={videoSrc}
                        title={titles[index]}
                        isActive={index === activeIndex}
                        isMuted={isMuted}
                        onToggleMute={toggleMute}
                        onVideoEnd={handleVideoEnd}
                    />
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default VideoCarousel;
