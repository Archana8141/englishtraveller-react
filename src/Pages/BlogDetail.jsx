
import React from "react";
import { Link, useParams } from "react-router-dom";
import "./BlogDetail.css";

/* =========================================
   BLOG DETAIL DATA
========================================= */


const blogDetails = {
    "christmas-day-flight-deals": {
        title: "Christmas Day Flight Deals: Discover The Best Deals and Offers",
        category: "Flight Deals",
        image: "/images/christmas-flight-deals.webp",
        readTime: "5 min read",
        content: []
    },

    "southwest-black-friday-deals": {
        title: "Ready to Fly for Less? Don't Miss Southwest's Black Friday Deals",
        category: "Flight Deals",
        image: "/images/southwest-black-friday.webp",
        readTime: "5 min read",
        content: []
    },

    "travel-tuesday-flight-deals": {
        title: "Travel Tuesday Flight Deals: Book Now And Save More on Your Next Trip",
        category: "Flight Deals",
        image: "/images/travel-tuesday-deals.webp",
        readTime: "5 min read",
        content: []
    },

    "cyber-monday-flight-deals": {
        title: "Cyber Monday Flight Deals: A Complete Guide to Finding the Best Offers",
        category: "Flight Deals",
        image: "/images/cyber-monday-flight-deals.webp",
        readTime: "5 min read",
        content: []
    },

    "american-airlines-last-minute-deals": {
        title: "American Airlines Last-Minute Deals: How To Find Best Deals?",
        category: "Flight Deals",
        image: "/images/american-airlines-last-minute.webp",
        readTime: "5 min read",
        content: []
    },

    "american-airlines-black-friday-deals": {
        title: "American Airlines Black Friday Deals: How to Find the Best Offers",
        category: "Flight Deals",
        image: "/images/american-airlines-black-friday.webp",
        readTime: "5 min read",
        content: []
    },

    "affordable-flight-deals": {
        title: "Best Affordable Flight Deals for Your Next Holiday",
        category: "Flight Deals",
        image: "/images/affordable-flight-deals.webp",
        readTime: "5 min read",
        content: []
    },

    "cheap-airline-tickets": {
        title: "How to Find Cheap Airline Tickets and Save Money",
        category: "Travel Guide",
        image: "/images/cheap-airline-tickets.webp",
        readTime: "5 min read",
        content: []
    },

    "travel-flight-discounts": {
        title: "Top Travel Deals and Flight Discounts You Should Know",
        category: "Travel Deals",
        image: "/images/travel-flight-discounts.webp",
        readTime: "5 min read",
        content: []
    },

    "hawaiian-airlines-baggage-policy": {
        title: "Hawaiian Airlines Baggage Policy: Complete Information on Rules, Fees, and Limits",
        category: "Airline Baggage Policy",
        image: "/images/hawaiian-airlines-baggage.webp",
        readTime: "5 min read",
        content: [
            // Keep your existing Hawaiian Airlines article sections here.
        ]
    }
};



/* =========================================
   RECENT BLOG POSTS
========================================= */

const recentPosts = [
    {
        id: 1,
        title: "Hawaiian Airlines Carry-On and Checked Bag Rules",
        image: "/images/recent-1.jpg",
        slug: "hawaiian-airlines-carry-on-rules"
    },
    {
        id: 2,
        title: "Airline Baggage Policy: Fees, Weight Limits and Size Restrictions",
        image: "/images/recent-2.jpg",
        slug: "airline-baggage-policy"
    },
    {
        id: 3,
        title: "Hawaiian Airlines Policy 2026: Complete Guide",
        image: "/images/recent-3.jpg",
        slug: "hawaiian-airlines-policy"
    }
];


/* =========================================
   TABLE OF CONTENTS
========================================= */

const TableOfContents = ({ sections }) => {

    return (

        <div className="detail-sidebar-card toc-card">

            <h3>Table of Contents</h3>

            <ul>

                {sections.map((section) => (

                    <li key={section.id}>

                        <a href={`#${section.id}`}>
                            {section.heading}
                        </a>

                        {section.subsections && (

                            <ul className="toc-submenu">

                                {section.subsections.map((sub) => (

                                    <li key={sub.id}>
                                        <a href={`#${sub.id}`}>
                                            {sub.heading}
                                        </a>
                                    </li>

                                ))}

                            </ul>

                        )}

                    </li>

                ))}

            </ul>

        </div>

    );

};


/* =========================================
   RECENT POSTS SIDEBAR
========================================= */

const RecentPosts = () => {

    return (

        <div className="detail-sidebar-card recent-card">

            <h3>Recent Posts</h3>

            <div className="recent-post-list">

                {recentPosts.map((post) => (

                    <Link
                        to={`/blog/${post.slug}`}
                        className="recent-post-item"
                        key={post.id}
                    >

                        <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                        />

                        <span>{post.title}</span>

                    </Link>

                ))}

            </div>

        </div>

    );

};


/* =========================================
   ARTICLE TABLE
========================================= */

const BaggageTable = ({ rows }) => {

    return (

        <div className="detail-table-wrapper">

            <table className="detail-baggage-table">

                <thead>

                    <tr>
                        <th>Description</th>
                        <th>Allowance</th>
                    </tr>

                </thead>

                <tbody>

                    {rows.map((row, index) => (

                        <tr key={index}>

                            <td>{row[0]}</td>

                            <td>{row[1]}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};


/* =========================================
   ARTICLE SECTION
========================================= */

const ArticleSection = ({ section }) => {

    return (

        <section
            className="detail-content-section"
            id={section.id}
        >

            <h2>{section.heading}</h2>

            {section.paragraphs?.map((paragraph, index) => (

                <p key={index}>{paragraph}</p>

            ))}


            {/* Bullet List */}

            {section.list && (

                <ul className="detail-article-list">

                    {section.list.map((item, index) => (

                        <li key={index}>

                            <strong>{item[0]}</strong>{" "}

                            {item[1]}

                        </li>

                    ))}

                </ul>

            )}


            {/* Nested Sections */}

            {section.subsections?.map((subsection) => (

                <section
                    className="detail-subsection"
                    id={subsection.id}
                    key={subsection.id}
                >

                    <h3>{subsection.heading}</h3>

                    {subsection.paragraphs?.map((paragraph, index) => (

                        <p key={index}>{paragraph}</p>

                    ))}

                    {subsection.table && (

                        <BaggageTable rows={subsection.table} />

                    )}

                </section>

            ))}

        </section>

    );

};


/* =========================================
   MAIN ARTICLE
========================================= */

const BlogArticle = ({ blog }) => {

    return (

        <article className="detail-article">

            {/* Featured Image */}

            <div className="detail-featured-image">

                <img
                    src={blog.image}
                    alt={blog.title}
                />

                <span className="detail-image-title">
                    {blog.category}
                </span>

            </div>


            {/* Article Meta */}

            <div className="detail-meta">

                <span>◷ {blog.readTime}</span>

                <span>◉ {blog.category}</span>

                <span className="detail-share">
                    ♧ Share Article
                </span>

            </div>


            {/* Article Introduction */}

            <div className="detail-article-content">

                <p>
                    Planning your trip is exciting, but understanding the
                    airline's baggage rules is equally important. Knowing
                    the baggage allowance in advance helps you prepare
                    for a smooth and comfortable journey.
                </p>

                {blog.content.map((section) => (

                    <ArticleSection
                        section={section}
                        key={section.id}
                    />

                ))}

            </div>

        </article>

    );

};


/* =========================================
   BLOG DETAIL PAGE
========================================= */

const BlogDetail = () => {

    const { slug } = useParams();

    const blog = blogDetails[slug];


    /* Blog Not Found */

    if (!blog) {

        return (

            <div className="detail-not-found">

                <h2>Blog Not Found</h2>

                <p>
                    Sorry, the blog you are looking for is not available.
                </p>

                <Link to="/blog">
                    Back to Blogs
                </Link>

            </div>

        );

    }


    return (

        <div className="blog-detail-page">


            {/* =================================
                BLOG HERO
            ================================= */}

            <section className="detail-hero">

                <div className="detail-breadcrumb">

                    <Link to="/">Home</Link>

                    <span>&gt;</span>

                    <Link to="/blog">Blog</Link>

                    <span>&gt;</span>

                    <span>{blog.title}</span>

                </div>


                <div className="detail-title-card">

                    <h1>{blog.title}</h1>

                </div>

            </section>


            {/* =================================
                BLOG DETAIL CONTENT
            ================================= */}

            <main className="detail-main-container">


                {/* Main Article */}

                <BlogArticle blog={blog} />


                {/* Sidebar */}
<aside className="detail-sidebar">

    {/* Table of Contents */}
    <div className="detail-sidebar-card toc-card">
        <h3>Table of Contents</h3>

        <ul>
            {/* Your existing TOC links and nested lists */}
        </ul>
    </div>

    {/* Recent Posts */}
    <div className="detail-sidebar-card recent-posts-card">
        <h3>Recent Posts</h3>

        <div className="recent-post-list">
            {/* Your existing recent post items */}
        </div>
    </div>

</aside>


            </main>


        </div>

    );

};

export default BlogDetail;
