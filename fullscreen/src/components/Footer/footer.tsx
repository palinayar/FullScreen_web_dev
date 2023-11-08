/**
 * Footer component representing the bottom section of the webpage.
 * Displays copyright information and site branding.
 *
 * @component
 * @returns {JSX.Element} The rendered Footer component.
 */
const Footer = () => {
    return (
        <>
            <style type="text/css">
                {`
                        .bottom {
                            bottom:0;
                            position:absolute;
                            width: 100%;
                           
                        }
                        .black{
                            background-color: #191818;
                        }
                                
                    `}
            </style>
            <footer
                role="contentinfo"
                aria-label="footer"
                className="bottom bg-dark text-center text-white"
                data-test="footer"
            >
                <section className="black text-center p-3">
                    © 2023 Copyright: FullScreen | All Rights Reserved
                </section>
            </footer>
        </>
    );
};

export default Footer;
