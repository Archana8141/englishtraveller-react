
import React, { useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "./StackingCards.css";

const destinations = [
    {
        id: "01",
        image: "/images/flights_to_sanfransico.webp",
        alt: "San Francisco",
        subtitle: "Explore Different Destinations",
        title: "Fly to San Francisco",
        description:
            "Explore the world-famous Golden Gate Bridge, the historic federal prison, and winding block of Lombard Street through our flights to San Francisco. Book your best flight at a low cost.",
        className: "card1",
        ariaLabel: "Read more about flights to San Francisco",
        link: "/destinations/san-francisco"
    },
    {
        id: "02",
        image: "/images/flights_to_paris.webp",
        alt: "Paris",
        subtitle: "Explore Different Destinations",
        title: "Flights to Paris",
        description:
            "Get best rates on flights to Paris. Explore the best places to be visited in Paris. And also different ways to book the affordable flight tickets.",
        className: "card2",
        ariaLabel: "Read more about flights to Paris",
        link: "/destinations/paris"
    },
    {
        id: "03",
        image: "/images/flights_to_tokyo.webp",
        alt: "Tokyo",
        subtitle: "Explore Different Destinations",
        title: "Flights to Tokyo",
        description:
            "Get budget-friendly prices on flights to Tokyo. Get to know more about the best places and cheap booking options.",
        className: "card3",
        ariaLabel: "Read more about flights to Tokyo",
        link: "/destinations/tokyo"
    }
];

function StackingCards() {

    const sectionRef = useRef(null);

    // Scroll reveal animation
    useEffect(() => {

        const section = sectionRef.current;

        if (!section) return;

        const cards = section.querySelectorAll("[data-stack-card]");

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                    }

                });

            },
            {
                threshold: 0.2
            }
        );

        cards.forEach((card) => {
            observer.observe(card);
        });

        return () => {
            observer.disconnect();
        };

    }, []);

    return (

        <section
            className="stack-section"
            ref={sectionRef}
        >

            <Swiper
                className="mobileSwiper"
                modules={[Pagination]}
                slidesPerView={1}
                spaceBetween={0}
                pagination={{
                    clickable: true
                }}
                breakpoints={{
                    992: {
                        enabled: false
                    }
                }}
            >

                {destinations.map((destination) => (

                    <SwiperSlide key={destination.id}>

                        <div
                            className={`stack-card ${destination.className}`}
                            data-stack-card
                        >

                            <div className="stack-container">

                                <div className="international-container">

                                    {/* LEFT SIDE IMAGE */}

                                    <div className="image-box">

                                        <img
                                            src={destination.image}
                                            alt={destination.alt}
                                            loading="lazy"
                                        />

                                    </div>


                                    {/* RIGHT SIDE CONTENT */}

                                    <div className="stack-content">

                                        <div className="number">
                                            {destination.id}
                                        </div>

                                        <span className="sub-title">
                                            {destination.subtitle}
                                        </span>

                                        <h2>
                                            {destination.title}
                                        </h2>

                                        <p>
                                            {destination.description}
                                        </p>

                                        <a
                                            href={destination.link}
                                            className="btn"
                                            aria-label={destination.ariaLabel}
                                        >
                                            Read more <span>↗</span>
                                        </a>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </SwiperSlide>

                ))}

            </Swiper>

        </section>

    );
}

export default StackingCards;
