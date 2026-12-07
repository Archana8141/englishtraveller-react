
import React from "react";
import { Link } from "react-router-dom";
import "./AboutPage.css";

const features = [
    {
        icon: "◉",
        title: "Best Range",
        description: "Best Flight Options",
    },
    {
        icon: "◎",
        title: "Safe Booking",
        description: "Secure Travel Booking",
    },
    {
        icon: "▣",
        title: "Calendar",
        description: "Useful Travel Dates",
    },
    {
        icon: "◉",
        title: "Customer Support",
        description: "Dedicated Help",
    },
    {
        icon: "▤",
        title: "Time and Money",
        description: "Save on Every Trip",
    },
    {
        icon: "♥",
        title: "Reliable Services",
        description: "Reliable Travel Support",
    },
];

const AboutPage = () => {
    return (
        <div className="about-page">

            {/* ================= BANNER ================= */}
            <section className="about-banner">
                <div className="about-banner-overlay">

                    <div className="about-banner-content">
                        <h1>
                            About <span>Us</span>
                        </h1>

                        <p>
                            We welcome you to the English Traveler. We are an independent travel information
                            <br className="desktop-break" />
                            provider.
                        </p>

                        <div className="about-breadcrumb">
                            <Link to="/">Home</Link>
                            <span>&gt;</span>
                            <span>About Us</span>
                        </div>
                    </div>

                </div>
            </section>


            {/* ================= ABOUT INTRODUCTION ================= */}
            <section className="about-content-section">
                <div className="about-content-container">

                    {/* LEFT CONTENT */}
                    <div className="about-text-content">

                        <h2>
                            Let’s Discover the World
                            <br />
                            With Us:
                        </h2>

                        <p>
                            At English Traveler, we think air travel should be affordable,
                            easy, and reachable for everyone. Whether you are setting up
                            a family vacation, a business trip, or that last minute getaway,
                            we’re here to help you track cheap flights without losing
                            the convenience part.
                        </p>

                        <p>
                            Our setup is meant to make booking flights feel uncomplicated.
                            We try to link travelers with solid airfare options across
                            domestic as well as international destinations. From checking
                            fares to browsing airline choices, we focus on keeping each
                            part of your booking flow smooth and, if possible, low stress.
                        </p>

                        <p>
                            Our aim isn’t just to help you snag a ticket. We also want
                            you to travel with confidence, like fully steady in your plans.
                        </p>

                    </div>


                    {/* RIGHT IMAGE */}
                    <div className="about-image-content">
                        <img
                            src="/images/about_us.webp"
                            alt="English Traveller travel assistance and flight booking"
                        />
                    </div>

                </div>
            </section>


            {/* ================= WHO WE ARE & OUR MISSION ================= */}
            <section className="about-info-section">

                <div className="about-info-container">

                    {/* WHO WE ARE */}
                    <div className="about-info-card">

                        <div className="about-info-heading">
                            <div className="about-info-icon">
                                <span>♧</span>
                            </div>

                            <h3>Who We Are</h3>
                        </div>

                        <div className="about-info-text">

                            <p>
                                English Traveler is this kind of airline-focused travel
                                platform that helps people uncover more budget-friendly
                                flight choices. We know that no trip is truly life-saving,
                                and honestly, the needs of each traveler don't line up
                                either.
                            </p>

                            <p>
                                Our focus is on making travel simple and accessible,
                                helping travelers find suitable flight options across
                                different ways of travel. Whether you're a casual flyer
                                or a frequent traveler, we want to make travel actually
                                useful in one place.
                            </p>

                            <p>
                                Our crew is ready to know and we care about, fixing up
                                the entire experience so that it appears kind of easy.
                                We work with airlines and the best travel teams,
                                aiming for a steady pulse all the time, so our customers
                                can notice better deals and make more thoughtful
                                decisions before they even board.
                            </p>

                            <p>
                                No matter if you're traveling for work, vacation,
                                holiday, or just to go see family and close friends,
                                English Traveler is here to help make your whole
                                journey more affordable.
                            </p>

                        </div>

                        <div className="about-card-decoration"></div>
                    </div>


                    {/* OUR MISSION */}
                    <div className="about-info-card">

                        <div className="about-info-heading">
                            <div className="about-info-icon">
                                <span>◎</span>
                            </div>

                            <h3>Our Mission</h3>
                        </div>

                        <div className="about-info-text">

                            <p>
                                Our mission is kind of simple – you know – we aim to
                                make air travel more accessible, by exploring
                                transparent, low-cost flight options for everyone.
                            </p>

                            <p>
                                We spend our time on delivering a smooth booking flow
                                while also sharing dependable travel information that
                                helps customers plan, feel steady, and move forward
                                with confidence. Honestly, we think every person should
                                have the chance to wander toward fresh horizons
                                without paying extra than they really need.
                            </p>

                            <p>
                                So by bringing together competitive flight choices
                                and a user-friendly experience, we want to turn
                                travel into a trusted travel companion for everyone
                                who's traveling, even if the plans are spontaneous.
                            </p>

                        </div>

                        <div className="about-card-decoration"></div>
                    </div>

                </div>

            </section>


            {/* ================= MAKE YOUR JOURNEY HASSLE-FREE ================= */}
            <section className="about-journey-section">

                <div className="about-journey-container">

                    {/* LEFT IMAGE */}
                    <div className="about-journey-image">

                        <div className="about-image-back-shape"></div>

                        <img
                            src="/images/journey.png"
                            alt="Travel consultant helping customers with flight bookings"
                        />

                    </div>


                    {/* RIGHT CONTENT */}
                    <div className="about-journey-content">

                        {/* LABEL */}
                        <div className="about-section-label">
                            <span>WHAT WE OFFER</span>
                            <div></div>
                        </div>


                        {/* HEADING */}
                        <h2>
                             <span className="highlight-text">Make Your Journey</span>
                            <br />
                            Hassle-Free
                        </h2>

                        <div className="about-heading-underline"></div>


                        {/* DESCRIPTION */}
                        <p>
                            We make sure that our customers get the best services
                            while traveling. With English Traveler, you will get
                            affordable flight tickets for both domestic and
                            international destinations. You will also get very
                            fast booking options, best and most competitive
                            airfare deals. Everything on a single platform is
                            the way of making everything smoother for you.
                        </p>

                        <p>
                            The complete process is simple, fast, and secure.
                            If you get confused, then you do not need to worry.
                            Our customer support team is there to help you.
                            We aim to make your traveling experience a memorable
                            one by ensuring your time and money.
                        </p>


                        {/* FEATURE CARDS */}
                        <div className="about-features-grid">

                            {features.map((feature, index) => (

                                <div
                                    className="about-feature-card"
                                    key={index}
                                >

                                    <div className="about-feature-icon">
                                        {feature.icon}
                                    </div>

                                    <div className="about-feature-text">
                                        <h4>{feature.title}</h4>
                                        <span>{feature.description}</span>
                                    </div>

                                </div>

                            ))}

                        </div>


                        {/* START JOURNEY BUTTON */}
                        <div className="about-journey-bottom">

                            <Link
                                to="/contact-us"
                                className="about-journey-btn"
                            >
                                Start Your Journey
                                <span>→</span>
                            </Link>

                            <div className="about-journey-line"></div>

                        </div>

                    </div>

                </div>

            </section>


{/* ================= WHY CHOOSE ENGLISH TRAVELER ================= */}

<section className="why-choose-section">

    <div className="why-choose-container">

        {/* SECTION HEADING */}
        <div className="why-choose-heading">
            <h2>Why Choose English Traveler?</h2>

            <p>
                Picking the proper travel platform really can make all the difference,
                like in a not so obvious way.
                <br />
                At English Traveler, we're all about value, convenience and, honestly,
                customer satisfaction too.
            </p>
        </div>


        {/* TIMELINE CONTENT */}
        <div className="why-choose-timeline">

            {/* CONNECTING DOTTED LINE */}
 <svg
    className="why-choose-connector"
    viewBox="0 0 1100 560"
    preserveAspectRatio="none"
    aria-hidden="true"
>
    <path
        d="
            M 180 25
            L 760 25
            Q 835 25 835 100
            L 835 300
            Q 835 355 780 355
            L 150 355
            Q 95 355 95 410
            L 95 530
        "
        fill="none"
        stroke="#7189aa"
        strokeWidth="1.4"
        strokeDasharray="6 7"
        strokeLinecap="round"
        strokeLinejoin="round"
    />
</svg>

            {/* ROW 1 */}
            <div className="why-choose-row why-row-one">

                <div className="why-choose-image">
                    <img
                        src="/images/journey_matter_1.webp"
                        alt="Traveler standing near an airplane at the airport"
                    />
                </div>

                <div className="why-choose-text">
                    <h3>Affordable Flight Deals</h3>

                    <p>
                        We help you find budget-friendly airfare options,
                        so you can go further and see more while spending
                        less which is kinda the whole point.
                    </p>
                </div>

            </div>


            {/* ROW 2 */}
            <div className="why-choose-row why-row-two">

                <div className="why-choose-text">
                    <h3>Simple Booking Experience</h3>

                    <p>
                        Our platform is built so you can search,
                        compare, and then reserve your flights quickly.
                        No extra hurdles, no needless complexity.
                    </p>
                </div>

                <div className="why-choose-image">
                    <img
                        src="/images/journey_matter_3.webp"
                        alt="Travelers walking together with an airplane and globe"
                    />
                </div>

            </div>


            {/* ROW 3 */}
            <div className="why-choose-row why-row-three">

                <div className="why-choose-image">
                    <img
                        src="/images/journey_matter_3.webp"
                        alt="Travelers exploring international destinations"
                    />
                </div>

                <div className="why-choose-text">
                    <h3>Reliable Travel Information</h3>

                    <p>
                        We share useful travel info that stays current
                        and practical. That way, your trip planning feels
                        a bit smarter, and your booking choices are
                        informed, not guesswork.
                    </p>
                </div>

            </div>

        </div>

    </div>

</section>



        <section className="commitment-section">
            <div className="commitment-container">
                <div className="commitment-content">
                    <h2>Our Commitment</h2>

                    <p>
                        At English Traveler, we try to make every trip feel a bit
                        easier, more affordable, and also more enjoyable. We keep
                        improving our services, broaden our travel options, and
                        aim to deliver better value to our customers, day after day.
                    </p>

                    <p>
                        Whether you are planning for your first flight or you are
                        a regular traveler who is looking for the best airfare.
                        This website will help you a lot. English Traveller is
                        your trusted guide for finding budget-friendly flights
                        and turning your everyday plan into an unforgettable trip.
                    </p>
                </div>
            </div>
        </section>



        </div>
    );
};

export default AboutPage;
