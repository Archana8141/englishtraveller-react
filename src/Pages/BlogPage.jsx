
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./BlogPage.css";

/* =========================================
   BLOG DATA
   Replace image paths and content with your
   actual blog records.
========================================= */

const blogData = [
    {
        id: 1,
        title: "Christmas Day Flight Deals: Discover The Best Deals and Offers",
        date: "November 25, 2026",
        image: "/images/christmas-flight-deals.webp",
        slug: "christmas-day-flight-deals",
    },
    {
        id: 2,
        title: "Ready to Fly for Less? Don't Miss Southwest's Black Friday Deals",
        date: "November 12, 2026",
        image: "/images/southwest-black-friday.webp",
        slug: "southwest-black-friday-deals",
    },
    {
        id: 3,
        title: "Travel Tuesday Flight Deals: Book Now And Save More on Your Next Trip",
        date: "November 12, 2026",
        image: "/images/travel-tuesday-deals.webp",
        slug: "travel-tuesday-flight-deals",
    },
    {
        id: 4,
        title: "Cyber Monday Flight Deals: A Complete Guide to Finding the Best Offers",
        date: "November 06, 2026",
        image: "/images/cyber-monday-flight-deals.webp",
        slug: "cyber-monday-flight-deals",
    },
    {
        id: 5,
        title: "American Airlines Last-Minute Deals: How To Find Best Deals?",
        date: "October 30, 2026",
        image: "/images/american-airlines-last-minute.webp",
        slug: "american-airlines-last-minute-deals",
    },
    {
        id: 6,
        title: "American Airlines Black Friday Deals: How to Find the Best Offers",
        date: "October 28, 2026",
        image: "/images/american-airlines-black-friday.webp",
        slug: "american-airlines-black-friday-deals",
    },
    {
        id: 7,
        title: "Best Affordable Flight Deals for Your Next Holiday",
        date: "October 22, 2026",
        image: "/images/affordable-flight-deals.webp",
        slug: "affordable-flight-deals",
    },
    {
        id: 8,
        title: "How to Find Cheap Airline Tickets and Save Money",
        date: "October 18, 2026",
        image: "/images/cheap-airline-tickets.webp",
        slug: "cheap-airline-tickets",
    },
    {
        id: 9,
        title: "Top Travel Deals and Flight Discounts You Should Know",
        date: "October 12, 2026",
        image: "/images/travel-flight-discounts.webp",
        slug: "travel-flight-discounts",
    },
];


/* =========================================
   BLOG PAGE
========================================= */

const BlogPage = () => {

    const [searchTerm, setSearchTerm] = useState("");
    const [showAll, setShowAll] = useState(false);

    /* Search functionality */

    const filteredBlogs = useMemo(() => {

        const search = searchTerm.trim().toLowerCase();

        if (!search) {
            return blogData;
        }

        return blogData.filter((blog) =>
            blog.title.toLowerCase().includes(search)
        );

    }, [searchTerm]);


    /* Initially show only 6 blogs */

    const visibleBlogs = showAll
        ? filteredBlogs
        : filteredBlogs.slice(0, 6);


    return (

        <div className="blog-page">

            {/* =================================
                BLOG BANNER
            ================================= */}

            <section className="blog-banner">

                <div className="blog-banner-overlay"></div>

                <div className="blog-banner-content">

                    <h1>Deals</h1>

                </div>

            </section>


            {/* =================================
                BLOG CONTENT
            ================================= */}

            <section className="blog-section">

                <div className="blog-container">

                    {/* Breadcrumb and Search */}

                    <div className="blog-topbar">

                        <div className="blog-breadcrumb">

                            <Link to="/">Home</Link>

                            <span>&gt;</span>

                            <span>Deals</span>

                        </div>


                        {/* Search */}

                        <div className="blog-search">

                            <input
                                type="search"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setShowAll(false);
                                }}
                                aria-label="Search blogs"
                            />

                            <svg
                                viewBox="0 0 24 24"
                                width="17"
                                height="17"
                                fill="none"
                            >
                                <circle
                                    cx="10.8"
                                    cy="10.8"
                                    r="6.5"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                />

                                <path
                                    d="M16 16L21 21"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                            </svg>

                        </div>

                    </div>


                    {/* Introduction */}

                    <div className="blog-intro">

                        <p>
                            Travel booking is incomplete without deals. Great deals
                            allow you to keep a track of your budget while planning
                            your dream trip. Our deals section combines every useful
                            resource on seasonal promotions, flight offers, discounted
                            fares, holiday coupons so you can save big on your travels.
                            Explore our deal-related guides to see which offer suits
                            your trip well whether you are planning for a vacation,
                            looking for affordable flights, or last-minute getaway.
                        </p>

                        <p>
                            Travelers can compare prices, available flight options
                            and discounts. Whether domestic escapes or international
                            adventures we have deals for you to explore before your
                            upcoming travel. Look for the latest deals and travel
                            resources suitable for your schedule and destination.
                            Make your travel experience smooth by keeping yourself
                            updated with us.
                        </p>

                    </div>


                    {/* Blog Cards */}

                    <div className="blog-grid">

                        {visibleBlogs.length > 0 ? (

                            visibleBlogs.map((blog) => (

                                <article
                                    className="blog-card"
                                    key={blog.id}
                                >

                                    {/* Blog Image */}

                                    <Link
                                        to={`/blog/${blog.slug}`}
                                        className="blog-image-link"
                                    >

                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            className="blog-card-image"
                                            loading="lazy"
                                        />

                                    </Link>


                                    {/* Blog Details */}

                                    <div className="blog-card-content">

                                        <span className="blog-date">
                                            Published on: {blog.date}
                                        </span>

                                        <h2>

                                            <Link to={`/blog/${blog.slug}`}>
                                                {blog.title}
                                            </Link>

                                        </h2>


                                        <Link
                                            to={`/blog/${blog.slug}`}
                                            className="blog-read-more"
                                        >
                                            Read More

                                            <span className="read-more-icon">
                                                ↗
                                            </span>

                                        </Link>

                                    </div>

                                </article>

                            ))

                        ) : (

                            <div className="blog-no-results">
                                <h3>No Blogs Found</h3>
                                <p>
                                    Sorry, no blogs match your search.
                                    Please try another keyword.
                                </p>
                            </div>

                        )}

                    </div>


                    {/* VIEW ALL / SHOW LESS */}

                    {filteredBlogs.length > 6 && (

                        <div className="blog-view-all">

                            <button
                                type="button"
                                onClick={() => {
                                    setShowAll((prev) => !prev);

                                    if (showAll) {
                                        document
                                            .querySelector(".blog-section")
                                            ?.scrollIntoView({
                                                behavior: "smooth",
                                                block: "start",
                                            });
                                    }
                                }}
                            >

                                {showAll ? "Show Less" : "View All"}

                            </button>

                        </div>

                    )}

                </div>

            </section>

        </div>

    );

};

export default BlogPage;
