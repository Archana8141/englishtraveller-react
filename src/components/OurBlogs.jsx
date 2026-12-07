
import React from "react";
import "./OurBlogs.css";

const blogs = [
    {
        id: 1,
        image: "/images/blogs/best-places-new-year.webp",
        imageAlt: "Best places to travel for New Year",
        title: "Best Places To Travel For New Year: Explore Unforgettable Destinations In USA",
        link: "#",
    },
    {
        id: 2,
        image: "/images/blogs/united-premier-1k.webp",
        imageAlt: "United Airlines Premier 1K",
        title: "United Airlines Premier 1K: Benefits, Status Levels & How to Qualify",
        link: "#",
    },
    {
        id: 3,
        image: "/images/blogs/hairspray-airplane.webp",
        imageAlt: "Can you take hairspray on the airplane",
        title: "Can You Take Hairspray On The Airplane: All the Rules Explained for 2026",
        link: "#",
    },
    {
        id: 4,
        image: "/images/blogs/american-airlines-lost-found.webp",
        imageAlt: "American Airlines lost and found",
        title: "American Airlines Lost & Found: How to Report and Recover Lost Items",
        link: "#",
    },
    {
        id: 5,
        image: "/images/blogs/alaska-airlines-boarding-pass.webp",
        imageAlt: "Alaska Airlines boarding pass",
        title: "How to Get, Download, and Use Alaska Airlines Boarding Pass",
        link: "#",
    },
];

function OurBlogs() {
    return (
        <section className="our-blogs-section">
            <div className="our-blogs-heading">
                <span className="our-blogs-subtitle">Explore blogs</span>

                <h2>Our Blogs</h2>

                <div className="heading-line"></div>

                <p>
                    Whether you are traveling to Ohio, San Francisco, or Paris,
                    explore the best destinations to travel through
                    <br className="desktop-break" />
                    our blogs. Know the various flight options to book the best.
                </p>
            </div>

            <div className="our-blogs-grid">
                {blogs.map((blog) => (
                    <article className="our-blog-card" key={blog.id}>
                        <a
                            href={blog.link}
                            className="our-blog-image-link"
                            aria-label={blog.imageAlt}
                        >
                            <img
                                src={blog.image}
                                alt={blog.imageAlt}
                                className="our-blog-image"
                                loading="lazy"
                            />
                        </a>

                        <div className="our-blog-content">
                            <h3>{blog.title}</h3>

                            <a href={blog.link} className="our-blog-read-more">
                                Read more
                                <span className="read-more-icon">↗</span>
                            </a>
                        </div>
                    </article>
                ))}
            </div>

            <div className="our-blogs-view-all">
                <a href="#">
                    View all <span>↗</span>
                </a>
            </div>
        </section>
    );
}

export default OurBlogs;
