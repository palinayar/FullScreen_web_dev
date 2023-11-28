// External imports
import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/free-solid-svg-icons/faCirclePlay";
import { faVolumeXmark } from "@fortawesome/free-solid-svg-icons/faVolumeXmark";
import { faVolumeHigh } from "@fortawesome/free-solid-svg-icons/faVolumeHigh";

// CSS imports
import "./VideoPlayer.css";

/**
 * Component for displaying a video player with play/pause and mute/unmute functionality.
 *
 * @param {Object} props The props for the component.
 * @param {string} props.src The source URL of the video.
 * @returns The rendered JSX element.
 */

interface videoProps {
    src: string;
    title: string;
    isActive: boolean;
    isMuted: boolean;
    onToggleMute: () => void;
    onVideoEnd: () => void;
}
const VideoPlayer: React.FC<videoProps> = ({
    src,
    title,
    isActive,
    isMuted,
    onToggleMute,
    onVideoEnd,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const video = videoRef.current;
    const [isPlaying, setIsPlaying] = React.useState(false);
    /**
     * Toggles play and pause of the video when the container is clicked.
     */
    const handlePlayPause = () => {
        if (video) {
            if (video.paused) {
                video.play();
                setIsPlaying(true);
            } else {
                video.pause();
                setIsPlaying(false);
            }
            return true;
        }
    };

    useEffect(() => {
        if (video && !isActive) {
            video.pause();
        }
    }, [isActive, video]);

    useEffect(() => {
        if (video) {
            video.muted = isMuted;
        }
    }, [isMuted, video]);

    useEffect(() => {
        if (video) {
            video.onended = () => {
                onVideoEnd();
            };
        }
    }, [onVideoEnd, video]);

    /**
     * Toggles mute and unmute of the video when the mute button is clicked.
     *
     * @param {React.MouseEvent} e - The click event.
     */
    const handleMuteUnmute = (e: React.MouseEvent) => {
        e.stopPropagation();
        onToggleMute();
    };

    return (
        <section className="video-container" data-test="video-player">
            <section className="video-player">
                <video
                    onClick={handlePlayPause}
                    ref={videoRef}
                    playsInline
                    muted
                    style={{ width: "100%" }}
                    data-test="video"
                >
                    <source src={src} type="video/mp4" />
                </video>
                <button
                    className="mute-btn"
                    aria-label="mute button"
                    onClick={(e) => handleMuteUnmute(e)}
                    data-test="mute-button"
                    data-muted={isMuted ? "muted" : "unmuted"}
                >
                    <FontAwesomeIcon
                        icon={isMuted ? faVolumeXmark : faVolumeHigh}
                        className="icon-mute-size"
                        data-test="volume-icon"
                    />
                </button>
                {isPlaying ? null : (
                    <button
                        className="play-btn"
                        aria-label="play button"
                        onClick={handlePlayPause}
                    >
                        <FontAwesomeIcon
                            icon={faCirclePlay}
                            className="icon-play-size"
                        />
                    </button>
                )}
                <p className="video-title">Staff picks: {title}</p>
            </section>
        </section>
    );
};

export default VideoPlayer;
