
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import "./OurBlogs.css";

/* =========================================
   GET BLOG IMAGE URL
========================================= */

const getImageUrl = (image) => {
    if (!image) return "";

    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    const baseURL = API.defaults.baseURL || "";
    const backendUrl = baseURL.replace(/\/api\/?$/, "");

    const imagePath = image.replace(/^\/+/, "");

    const encodedImagePath = imagePath
        .split("/")
        .map((part) => encodeURIComponent(part))
        .join("/");

    return `${backendUrl}/${encodedImagePath}`;
};

/* =========================================
   FORMAT DATE
========================================= */

const getPublishedDate = (blog) => {
    const date = blog.published_at || blog.created_at;

    if (!date) return 0;

    const timestamp = new Date(date).getTime();

    return Number.isNaN(timestamp) ? 0 : timestamp;
};

/* =========================================
   OUR BLOGS COMPONENT
========================================= */

function OurBlogs() {

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /* =========================================
       FETCH BLOGS FROM DATABASE
    ========================================= */

    useEffect(() => {
        const controller = new AbortController();

        const fetchBlogs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get("/blogs", {
                    params: {
                        language: "en"
                    },
                    signal: controller.signal
                });

                if (response.data?.success !== true) {
                    throw new Error(
                        response.data?.message ||
                        "Unable to fetch blogs."
                    );
                }

                const blogRecords = response.data.blogs;

                if (!Array.isArray(blogRecords)) {
                    throw new Error("Invalid blog data received.");
                }

                /* ONLY PUBLISHED BLOGS */

                const publishedBlogs = blogRecords.filter((blog) => {

                    const isPublished =
                        blog.is_draft === undefined ||
                        blog.is_draft === null ||
                        String(blog.is_draft) === "0";

                    return (
                        isPublished &&
                        blog.blog_heading &&
                        blog.blog_url
                    );
                });

                /* SORT LATEST BLOGS FIRST */

                const sortedBlogs = [...publishedBlogs].sort(
                    (a, b) => getPublishedDate(b) - getPublishedDate(a)
                );

                /* DISPLAY LATEST FIVE BLOGS */

                const latestBlogs = sortedBlogs.slice(0, 5);

                if (!controller.signal.aborted) {
                    setBlogs(latestBlogs);
                }

            } catch (err) {

                if (
                    err.name === "CanceledError" ||
                    err.code === "ERR_CANCELED" ||
                    err.name === "AbortError"
                ) {
                    return;
                }

                console.error("OUR BLOGS API ERROR:", err);

                if (!controller.signal.aborted) {
                    setError(
                        err.response?.data?.message ||
                        err.message ||
                        "Unable to load blogs."
                    );

                    setBlogs([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchBlogs();

        return () => controller.abort();

    }, []);

    /* =========================================
       RENDER
    ========================================= */

    return (
        <section className="our-blogs-section">

            {/* HEADING */}

            <div className="our-blogs-heading">

                <span className="our-blogs-subtitle">
                    Explore blogs
                </span>

                <h2>Our Blogs</h2>

                <div className="heading-line"></div>

                <p>
                    Whether you are traveling to Ohio, San Francisco, or Paris,
                    explore the best destinations to travel through
                    <br className="desktop-break" />
                    our blogs. Know the various flight options to book the best.
                </p>

            </div>

            {/* BLOG GRID */}

            {loading ? (

                <div className="our-blogs-message">
                    <p>Loading blogs...</p>
                </div>

            ) : error ? (

                <div className="our-blogs-message">
                    <p>{error}</p>
                </div>

            ) : blogs.length > 0 ? (

                <div className="our-blogs-grid">

                    {blogs.map((blog) => (

                        <article
                            className="our-blog-card"
                            key={blog.id}
                        >

                            {/* BLOG IMAGE */}

                            <Link
                                to={`/blog/${blog.blog_url}`}
                                className="our-blog-image-link"
                                aria-label={blog.blog_heading}
                            >

                                {blog.image ? (

                                    <img
                                        src={getImageUrl(blog.image)}
                                        alt={
                                            blog.alt_tag ||
                                            blog.blog_heading
                                        }
                                        className="our-blog-image"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />

                                ) : null}

                            </Link>

                            {/* BLOG CONTENT */}

                            <div className="our-blog-content">

                                <h3>
                                    <Link to={`/blog/${blog.blog_url}`}>
                                        {blog.blog_heading}
                                    </Link>
                                </h3>

                                <Link
                                    to={`/blog/${blog.blog_url}`}
                                    className="our-blog-read-more"
                                >
                                    Read more

                                    <span className="read-more-icon">
                                        ↗
                                    </span>
                                </Link>

                            </div>

                        </article>

                    ))}

                </div>

            ) : (

                <div className="our-blogs-message">
                    <p>No blogs available at the moment.</p>
                </div>

            )}

            {/* VIEW ALL */}

            {!loading && !error && blogs.length > 0 && (

                <div className="our-blogs-view-all">

                    <Link to="/blog">
                        View all <span>↗</span>
                    </Link>

                </div>

            )}

        </section>
    );
}

export default OurBlogs;
