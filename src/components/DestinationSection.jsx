
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./DestinationSection.css";

const destinations = [
    {
        id: 1,
        name: "New York",
        image: "/images/new_york.webp",
        alt: "New York City skyline",
        href: "/destinations/new-york",
    },
    {
        id: 2,
        name: "Australia",
        image: "/images/australia.webp",
        alt: "Sydney Opera House",
        href: "/destinations/australia",
    },
    {
        id: 3,
        name: "Brazil",
        image: "/images/brazil.webp",
        alt: "Rio de Janeiro cable car",
        href: "/destinations/brazil",
    },
    {
        id: 4,
        name: "London",
        image: "/images/new_york.webp",
        alt: "London city skyline",
        href: "/destinations/london",
    },
    {
        id: 5,
        name: "Paris",
        image: "/images/australia.webp",
        alt: "Paris Eiffel Tower",
        href: "/destinations/paris",
    },
    {
        id: 6,
        name: "Dubai",
        image: "/images/brazil.webp",
        alt: "Dubai skyline",
        href: "/destinations/dubai",
    },
];

function DestinationSection() {
    return (
        <section className="destination-section">

            {/* Heading */}
            <div className="destination-heading">
                <span>Explore destination</span>

                <h2>Book Affordable Flights to Ohio</h2>

                <p>
                    Discover the Cedar Point, museums, and wildlife
                    sanctuary of Ohio with us. By booking affordable
                    flights, passengers can enjoy the beauty of
                    this great city.
                </p>
            </div>

            {/* Destination Slider */}
            <div className="destination-slider-wrapper">

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={3}
                    loop={true}
                    pagination={{
                        clickable: true,
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 20,
                        },
                        600: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },
                    }}
                    className="destination-swiper"
                >

                    {destinations.map((destination) => (
                        <SwiperSlide key={destination.id}>

                            <div className="destination-card">

                                <div className="destination-card-inner">

                                    {/* Front Side */}
                                    <div className="destination-card-front">
                                        <img
                                            src={destination.image}
                                            alt={destination.alt}
                                            loading="lazy"
                                        />
                                    </div>

                                    {/* Back Side */}
                                    <div className="destination-card-back">

                                        <img
                                            src={destination.image}
                                            alt=""
                                            loading="lazy"
                                            aria-hidden="true"
                                        />

                                        <div className="destination-card-overlay">

                                            <h3>{destination.name}</h3>

                                            <a href={destination.href}>
                                                View Destination
                                                <span aria-hidden="true">↗</span>
                                            </a>

                                        </div>
                                    </div>

                                </div>
                            </div>

                        </SwiperSlide>
                    ))}

                </Swiper>
            </div>

            {/* View All Button */}
            <div className="destination-button">
                <a href="#">
                    View all <span>↗</span>
                </a>
            </div>

        </section>
    );
}

export default DestinationSection;
