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
            <footer className="bottom bg-dark text-center text-white">
                <div className="black text-center p-3">
                    © 2023 Copyright: FullScreen | All Rights Reserved
                </div>
            </footer>
        </>
    );
};

export default Footer;
