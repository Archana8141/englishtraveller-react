import React from "react";

import Hero from "../components/Hero";
import About from "../components/About";
import StackingCards from "../components/StackingCards";
import DestinationSection from "../components/DestinationSection";
import OurBlogs from "../components/OurBlogs";
import Testimonials from "../components/Testimonials";
import FAQSection from "../components/FAQSection";

function Home() {

    const handleSearch = (data) => {
        console.log("Flight search:", data);
    };

    return (
        <>
            <Hero
                bgImage="/images/hero-banner.jpg"
                onSearch={handleSearch}
            />

            <About />

            <StackingCards />

            <DestinationSection />

            <OurBlogs />

            <Testimonials />

            <FAQSection />
        </>
    );
}

export default Home;