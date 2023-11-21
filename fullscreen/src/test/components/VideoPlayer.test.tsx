// External imports
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";

// Internal imports
import VideoPlayer from "../../components/VideoPlayer/VideoPlayer";

describe("VideoPlayer", () => {
    const testSrc = "../../assets/videos/LegoBatman.mp4";

    beforeEach(() => {
        render(<VideoPlayer src={testSrc} title={"Lego Batman"} />);
    });

    afterEach(() => {
        cleanup();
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

    it("changes icon on mute button click", async () => {
        const muteButton = screen.getByTestId("mute-button");

        expect(muteButton).toHaveAttribute("data-muted", "muted");

        userEvent.click(muteButton);

        await waitFor(() => {
            expect(muteButton).toHaveAttribute("data-muted", "unmuted");
        });

        userEvent.click(muteButton);

        await waitFor(() => {
            expect(muteButton).toHaveAttribute("data-muted", "muted");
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
