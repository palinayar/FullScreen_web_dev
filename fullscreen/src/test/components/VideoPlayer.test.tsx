// External imports
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

// Internal imports
import VideoPlayer from "../../components/VideoPlayer/VideoPlayer";

describe("VideoPlayer", () => {
    const testSrc = "../../assets/videos/LegoBatman.mp4";
    const mockToggleMute = vi.fn();
    const mockOnVideoEnd = vi.fn();

    beforeEach(() => {
        render(
            <VideoPlayer
                src={testSrc}
                title={"Lego Batman"}
                isActive={false}
                isMuted={false}
                onToggleMute={mockToggleMute}
                onVideoEnd={mockOnVideoEnd}
            />
        );
    });

    afterEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it("matches snapshot", () => {
        const videoPlayerElement = screen.getAllByTestId("video");
        expect(videoPlayerElement).toMatchSnapshot();
    });

    it("renders correctly with given src", () => {
        const sourceElement = screen
            .getByTestId("video")
            .querySelector("source");
        expect(sourceElement).toHaveAttribute("src", testSrc);
    });

    it("calls toggleMute on mute button click", async () => {
        const muteButton = screen.getByTestId("mute-button");

        userEvent.click(muteButton);

        await waitFor(() => {
            expect(mockToggleMute).toHaveBeenCalled();
        });

        userEvent.click(muteButton);

        await waitFor(() => {
            expect(mockToggleMute).toHaveBeenCalledTimes(2);
        });
    });

    it("extracts and displays correct title from src", async () => {
        await waitFor(() => {
            expect(
                screen.getByText("Staff picks: Lego Batman")
            ).toBeInTheDocument();
        });
    });
});
