// External imports
import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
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

    /**
     * Toggles play and pause of the video when the container is clicked.
     */
    const handlePlayPause = () => {
        const video = videoRef.current;
        if (video) {
            video.paused ? video.play() : video.pause();
            return true;
        }
    };

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            if (isActive) {
                video.play();
            } else {
                video.pause();
            }
        }
    }, [isActive]);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted;
        }
    }, [isMuted]);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.onended = () => {
                onVideoEnd();
            };
        }
    }, [onVideoEnd]);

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
                    autoPlay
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
                        className="icon-size"
                        data-test="volume-icon"
                    />
                </button>
                <p className="video-title">Staff picks: {title}</p>
            </section>
        </section>
    );
};

export default VideoPlayer;
