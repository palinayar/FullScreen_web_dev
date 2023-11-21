// External imports
import { render, screen } from "@testing-library/react";

// Internal imports
import Footer from "../../components/Footer/footer";

describe("Footer", () => {
    beforeEach(() => {
        render(<Footer />);
    });

    it("renders footer element", () => {
        const footerElement = screen.getByTestId("footer");
        expect(footerElement).toBeInTheDocument();

        const footerText = screen.getByText(
            "© 2023 Copyright: FullScreen | All Rights Reserved"
        );
        expect(footerText).toBeVisible();
    });

    it("matches snapshot", () => {
        const footerElement = screen.getByTestId("footer");
        expect(footerElement).toMatchSnapshot();
    });
});
