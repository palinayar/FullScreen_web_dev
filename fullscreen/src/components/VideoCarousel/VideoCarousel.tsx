import { Carousel } from "react-bootstrap";
import videoFile1 from "../../assets/videos/LegoBatman.mp4";
import videoFile2 from "../../assets/videos/ForrestGump.mp4";
import videoFile3 from "../../assets/videos/AvengersInfinityWar.mp4";
import videoFile4 from "../../assets/videos/Coco.mp4";
import videoFile5 from "../../assets/videos/AboutTime.mp4";
import videoFile6 from "../../assets/videos/RainMan.mp4";
import videoFile7 from "../../assets/videos/LittleMissSunshine.mp4";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import "./VideoCarousel.css";

const VideoCarousel = () => {
    const movieTrailers = [
        videoFile1,
        videoFile2,
        videoFile3,
        videoFile4,
        videoFile5,
        videoFile6,
        videoFile7,
    ];

    return (
        <Carousel className="carousel">
            {movieTrailers.map((videoSrc, index) => (
                <Carousel.Item key={index} interval={30000}>
                    <VideoPlayer src={videoSrc} />
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default VideoCarousel;
