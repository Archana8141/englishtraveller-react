
import React from "react";
import "./About.css";

const defaultImages = {
    main: "/images/about_us.webp",
    globe: "/images/about_us_ellipse_1.webp",
    meeting: "/images/about_us_ellipse_3.webp",
    desk: "/images/about_us_ellipse_3.webp",
};

const About = ({
    images = {},
    label = "About Us",
    title = "Discover the World With Us",
    text = "In English Traveller, we built a journey that makes your every moment memorable. We built that into every traveler thinks about before flying: a price that you can trust, and a person whom you can call when your schedule changes.",
    buttonText = "Read more",
    buttonHref = "/about-us",
    clipBlob = false,
}) => {
    const img = { ...defaultImages, ...images };

    return (
        <section className="about-section">

            {/* SVG Blob Clip Path */}

            <svg
                width="0"
                height="0"
                style={{ position: "absolute" }}
                aria-hidden="true"
                focusable="false"
            >
                <defs>
                    <clipPath
                        id="about-blob"
                        clipPathUnits="objectBoundingBox"
                    >
                        <path
                            transform="scale(0.0017513 0.0018051)"
                            d="M240 0 L500 0 C545 0 571 30 571 70 L571 310 C571 360 520 380 500 420 C480 470 470 520 410 545 C350 570 280 560 230 520 C180 490 120 470 105 430 C100 380 60 340 0 300 L0 200 C0 160 60 140 120 135 C180 130 200 60 240 0 Z"
                        />
                    </clipPath>
                </defs>
            </svg>

            <div className="about-container">

                {/* LEFT: IMAGE SECTION */}

                <div className="about-media">

                    {/* Main Image */}

                    <div className="about-card">
                        <img
                            src={img.main}
                            alt="Travellers planning flights at an airport"
                            className={clipBlob ? "is-blob" : ""}
                            loading="lazy"
                        />
                    </div>

                    {/* Globe Circle */}

                    <div className="about-circle about-circle--globe">
                        <img
                            src={img.globe}
                            alt="Globe with world landmarks"
                            loading="lazy"
                        />
                    </div>

                    {/* Meeting Circle */}

                    <div className="about-circle about-circle--meeting">
                        <img
                            src={img.meeting}
                            alt="Travel agents helping customers"
                            loading="lazy"
                        />
                    </div>

                    {/* Desk Circle */}

                    <div className="about-circle about-circle--desk">
                        <img
                            src={img.desk}
                            alt="Customer at a travel desk"
                            loading="lazy"
                        />
                    </div>

                </div>

                {/* RIGHT: TEXT SECTION */}

                <div className="about-content">

                    {/* Subtitle */}

                    <span className="about-label">
                        {label}
                    </span>

                    {/* Heading */}

                    <h2 className="about-title">
                        {title}
                    </h2>

                    {/* Description */}

                    <p className="about-text">
                        {text}
                    </p>

                    {/* Read More Button */}

                    <a
                        className="about-btn"
                        href={buttonHref}
                    >
                        <span className="about-btn-text">
                            {buttonText}
                        </span>

                        <span
                            className="about-btn-arrow"
                            aria-hidden="true"
                        >
                            &rarr;
                        </span>
                    </a>

                </div>

            </div>

        </section>
    );
};

export default About;
