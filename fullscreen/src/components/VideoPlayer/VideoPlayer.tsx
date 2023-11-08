// External imports
import React, { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVolumeXmark } from "@fortawesome/free-solid-svg-icons/faVolumeXmark";
import { faVolumeHigh } from "@fortawesome/free-solid-svg-icons/faVolumeHigh";

// CSS imports
import "./VideoPlayer.css";

/**
 * Component for displaying a video player with play/pause and mute/unmute functionality.
 *
 * @param {Object} props - The props for the component.
 * @param {string} props.src - The source URL of the video.
 * @returns {JSX.Element} - The rendered JSX element.
 */
const VideoPlayer: React.FC<{ src: string }> = ({ src }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    /**
     * Toggles play and pause of the video when the container is clicked.
     */
    const handlePlayPause = () => {
        const video = videoRef.current;
        if (video) {
            video.paused ? video.play() : video.pause();
        }
    };

    /**
     * Toggles mute and unmute of the video when the mute button is clicked.
     *
     * @param {React.MouseEvent} e - The click event.
     */
    const handleMuteUnmute = (e: React.MouseEvent) => {
        e.stopPropagation();
        const video = videoRef.current;
        if (video) {
            video.muted = !video.muted;
            setIsMuted(video.muted);
        }
    };

    function getTitle(videoSrc: string) {
        const videoParts = videoSrc.split("/");
        const videoString = videoParts[videoParts.length - 1];
        const titleString = videoString.split(".")[0];
        const title = titleString.split(/(?=[A-Z])/).join(" ");
        return title;
    }

    return (
        <section className="video-container">
            <section className="video-player">
                <video
                    onClick={handlePlayPause}
                    ref={videoRef}
                    loop
                    playsInline
                    autoPlay
                    muted
                    style={{ width: "100%" }}
                >
                    <source src={src} type="video/mp4" />
                </video>
                <button
                    className="mute-btn"
                    aria-label="mute button"
                    onClick={(e) => handleMuteUnmute(e)}
                >
                    <FontAwesomeIcon
                        icon={isMuted ? faVolumeXmark : faVolumeHigh}
                        className="icon-size"
                    />
                </button>
                <p className="video-title">Staff picks: {getTitle(src)}</p>
            </section>
        </section>
    );
};

export default VideoPlayer;
