import React, {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import { Link, useParams } from "react-router-dom";

import API from "../api/axios";

import "./BlogDetail.css";


/* =========================================
   API RESPONSE HELPER
========================================= */

const getArrayFromResponse = (response, key) => {
    const data = response?.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.[key])) return data[key];
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.[key])) return data.data[key];

    return [];
};


/* =========================================
   CATEGORY HELPERS
========================================= */

const getCategoryId = (category) =>
    category?.id ??
    category?.category_id ??
    category?.categoryId;

const getCategorySlug = (category) =>
    category?.slug ||
    category?.category_slug ||
    category?.category_url ||
    "";

const getCategoryName = (category) =>
    category?.name ||
    category?.category_name ||
    category?.title ||
    "";

const getBlogCategoryId = (blog) =>
    blog?.category_id ??
    blog?.categoryId ??
    blog?.category?.id ??
    blog?.category?.category_id;

const getBlogCategorySlug = (blog) =>
    blog?.category_slug ||
    blog?.category_url ||
    blog?.category?.slug ||
    blog?.category?.category_slug ||
    "";

const getBlogCategoryName = (blog) =>
    blog?.category_name ||
    blog?.category?.name ||
    blog?.category?.category_name ||
    "Travel";


/* =========================================
   SUBCATEGORY HELPERS
========================================= */

const getSubcategoryId = (subcategory) =>
    subcategory?.id ??
    subcategory?.subcategory_id ??
    subcategory?.subcategoryId;

const getSubcategorySlug = (subcategory) =>
    subcategory?.slug ||
    subcategory?.subcategory_slug ||
    subcategory?.subcategory_url ||
    "";

const getSubcategoryName = (subcategory) =>
    subcategory?.name ||
    subcategory?.subcategory_name ||
    subcategory?.title ||
    "";

const getBlogSubcategoryId = (blog) =>
    blog?.subcategory_id ??
    blog?.subcategoryId ??
    blog?.subcategory?.id ??
    blog?.subcategory?.subcategory_id;

const getBlogSubcategorySlug = (blog) =>
    blog?.subcategory_slug ||
    blog?.subcategory_url ||
    blog?.subcategory?.slug ||
    blog?.subcategory?.subcategory_slug ||
    "";


/* =========================================
   CREATE FALLBACK SLUG
========================================= */

const createSlug = (value = "") =>
    String(value)
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");


/* =========================================
   GET ARTICLE URL SLUG

   PRIORITY:
   1. SUBCATEGORY
   2. CATEGORY
========================================= */

const getArticleCategorySlug = (
    blog,
    categories,
    subcategories
) => {

    /* FIRST PRIORITY: DIRECT SUBCATEGORY SLUG */

    const directSubcategorySlug =
        getBlogSubcategorySlug(blog);

    if (directSubcategorySlug) {
        return directSubcategorySlug;
    }


    /* SECOND: MATCH SUBCATEGORY ID */

    const blogSubcategoryId = String(
        getBlogSubcategoryId(blog) ?? ""
    );

    if (blogSubcategoryId) {

        const matchedSubcategory = subcategories.find(
            (subcategory) =>
                String(getSubcategoryId(subcategory) ?? "") ===
                blogSubcategoryId
        );

        const subcategorySlug =
            getSubcategorySlug(matchedSubcategory);

        if (subcategorySlug) {
            return subcategorySlug;
        }
    }


    /* THIRD: SUBCATEGORY NAME */

    const subcategoryName =
        blog?.subcategory_name ||
        blog?.subcategory?.name ||
        blog?.subcategory?.subcategory_name ||
        "";

    if (subcategoryName) {
        return createSlug(subcategoryName);
    }


    /* SECOND PRIORITY: CATEGORY */

    const directCategorySlug =
        getBlogCategorySlug(blog);

    if (directCategorySlug) {
        return directCategorySlug;
    }


    /* MATCH CATEGORY ID */

    const blogCategoryId = String(
        getBlogCategoryId(blog) ?? ""
    );

    if (blogCategoryId) {

        const matchedCategory = categories.find(
            (category) =>
                String(getCategoryId(category) ?? "") ===
                blogCategoryId
        );

        const categorySlug =
            getCategorySlug(matchedCategory);

        if (categorySlug) {
            return categorySlug;
        }
    }


    /* LAST FALLBACK */

    return createSlug(getBlogCategoryName(blog)) || "blog";
};


/* =========================================
   IMAGE URL
========================================= */

const getImageUrl = (image) => {
    if (!image) return "";

    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    const baseURL = API.defaults.baseURL || "";
    const backendUrl = baseURL.replace(/\/api\/?$/, "");

    const imagePath = image
        .replace(/^\/+/, "")
        .split("/")
        .map((part) => encodeURIComponent(part))
        .join("/");

    return `${backendUrl}/${imagePath}`;
};


/* =========================================
   FORMAT DATE
========================================= */

const formatDate = (date) => {
    if (!date) return "";

    const dateValue = new Date(date);

    if (Number.isNaN(dateValue.getTime())) {
        return "";
    }

    return dateValue.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "2-digit"
    });
};


/* =========================================
   TABLE OF CONTENTS
========================================= */

const TableOfContents = ({ sections }) => {

    const handleClick = (e, id) => {
        e.preventDefault();

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    return (
        <div className="detail-sidebar-card toc-card">

            <h3>Table of Contents</h3>

            {sections.length > 0 ? (

                <ul>
                    {sections.map((section) => (

                        <li key={section.id}>

                            <a
                                href={`#${section.id}`}
                                onClick={(e) =>
                                    handleClick(e, section.id)
                                }
                            >
                                {section.heading}
                            </a>

                            {section.subsections.length > 0 && (

                                <ul className="toc-submenu">

                                    {section.subsections.map((sub) => (

                                        <li key={sub.id}>

                                            <a
                                                href={`#${sub.id}`}
                                                onClick={(e) =>
                                                    handleClick(e, sub.id)
                                                }
                                            >
                                                {sub.heading}
                                            </a>

                                        </li>

                                    ))}

                                </ul>

                            )}

                        </li>

                    ))}
                </ul>

            ) : (

                <p>No sections available.</p>

            )}

        </div>
    );
};


/* =========================================
   RECENT POSTS SIDEBAR
========================================= */

const RecentPosts = ({
    posts,
    categories,
    subcategories
}) => {

    return (
        <div className="detail-sidebar-card recent-card">

            <h3>Recent Posts</h3>

            <div className="recent-post-list">

                {posts.length > 0 ? (

                    posts.map((post) => {

                        const postCategorySlug =
                            getArticleCategorySlug(
                                post,
                                categories,
                                subcategories
                            );

                        const articleUrl = postCategorySlug
                            ? `/${postCategorySlug}/${post.blog_url}`
                            : `/blog/${post.blog_url}`;

                        return (

                            <Link
                                to={articleUrl}
                                className="recent-post-item"
                                key={post.id}
                            >

                                {post.image && (

                                    <img
                                        src={getImageUrl(post.image)}
                                        alt={
                                            post.alt_tag ||
                                            post.blog_heading
                                        }
                                        loading="lazy"
                                    />

                                )}

                                <span>{post.blog_heading}</span>

                            </Link>

                        );
                    })

                ) : (

                    <p>No recent posts available.</p>

                )}

            </div>

        </div>
    );
};


/* =========================================
   ARTICLE CONTENT
========================================= */

const BlogArticle = ({
    blog,
    articleRef,
    onShare
}) => {

    return (

        <article className="detail-article">

            {/* FEATURED IMAGE */}

            {blog.image && (

                <div className="detail-featured-image">

                    <img
                        src={getImageUrl(blog.image)}
                        alt={blog.alt_tag || blog.blog_heading}
                    />

                    <span className="detail-image-title">
                        {blog.category_name || "Travel"}
                    </span>

                </div>

            )}


            {/* ARTICLE META */}

            <div className="detail-meta">

                {/* BOOK FLIGHT: OPENS CONTACT PAGE */}

                <Link
                    to="/contact"
                    className="detail-pill-link"
                >
                    ✈ Book Flight
                </Link>

                {/* REQUEST A CALL: CLICK TO CALL */}

                <a
                    href="tel:+18444263868"
                    className="detail-pill-link"
                >
                    ☎ Request a Call
                </a>

                {blog.published_at && (

                    <span>
                        {formatDate(blog.published_at)}
                    </span>

                )}

                <button
                    type="button"
                    className="detail-share"
                    onClick={onShare}
                >
                    ♧ Share Article
                </button>

            </div>


            {/* DATABASE ARTICLE CONTENT */}

            <div
                className="detail-article-content"
                ref={articleRef}
                dangerouslySetInnerHTML={{
                    __html: blog.blog_description || ""
                }}
            />

        </article>

    );
};


/* =========================================
   MAIN BLOG DETAIL PAGE
========================================= */

const BlogDetail = () => {

    const { slug } = useParams();

    const [blog, setBlog] = useState(null);

    const [recentPosts, setRecentPosts] = useState([]);

    const [categories, setCategories] = useState([]);

    const [subcategories, setSubcategories] = useState([]);

    const [sections, setSections] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const articleRef = useRef(null);


    /* =========================================
       FETCH SINGLE BLOG FROM NODE API
    ========================================= */

    useEffect(() => {

        const controller = new AbortController();

        const fetchBlog = async () => {

            try {

                setLoading(true);
                setError("");
                setBlog(null);
                setSections([]);

                const response = await API.get(
                    `/blogs/url/${encodeURIComponent(slug)}`,
                    {
                        signal: controller.signal
                    }
                );

                console.log("BLOG DETAIL API:", response.data);

                if (
                    response.data?.success !== true ||
                    !response.data?.blog
                ) {
                    throw new Error("Blog not found.");
                }

                setBlog(response.data.blog);

            } catch (err) {

                if (
                    err.name === "CanceledError" ||
                    err.code === "ERR_CANCELED"
                ) {
                    return;
                }

                console.error("BLOG DETAIL ERROR:", err);

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load this blog."
                );

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        };


        if (slug) {
            fetchBlog();
        }

        return () => {
            controller.abort();
        };

    }, [slug]);


    /* =========================================
       FETCH RECENT BLOGS, CATEGORIES
       AND SUBCATEGORIES
    ========================================= */

    useEffect(() => {

        const controller = new AbortController();

        const fetchRecentBlogs = async () => {

            try {

                const [
                    blogResponse,
                    categoryResponse,
                    subcategoryResponse
                ] = await Promise.all([

                    API.get("/blogs", {
                        params: {
                            language: "en"
                        },
                        signal: controller.signal
                    }),

                    API.get("/categories", {
                        signal: controller.signal
                    }),

                    API.get("/subcategories", {
                        signal: controller.signal
                    })

                ]);

                if (controller.signal.aborted) return;

                const allBlogs = getArrayFromResponse(
                    blogResponse,
                    "blogs"
                );

                const categoryRecords = getArrayFromResponse(
                    categoryResponse,
                    "categories"
                );

                const subcategoryRecords = getArrayFromResponse(
                    subcategoryResponse,
                    "subcategories"
                );

                setCategories(categoryRecords);
                setSubcategories(subcategoryRecords);


                /* FILTER PUBLISHED BLOGS */

                const latestBlogs = allBlogs

                    .filter((item) => {

                        const value = item.is_draft;

                        const isPublished =
                            value === undefined ||
                            value === null ||
                            String(value).toLowerCase() === "0" ||
                            String(value).toLowerCase() === "false" ||
                            String(value).toLowerCase() === "published";

                        return (
                            isPublished &&
                            String(item.id) !== String(blog?.id) &&
                            item.blog_heading &&
                            item.blog_url
                        );

                    })

                    .sort((a, b) => {

                        const dateA = new Date(
                            a.published_at || a.created_at || 0
                        ).getTime();

                        const dateB = new Date(
                            b.published_at || b.created_at || 0
                        ).getTime();

                        return dateB - dateA;

                    })

                    .slice(0, 5);

                setRecentPosts(latestBlogs);

            } catch (err) {

                if (
                    err.name !== "CanceledError" &&
                    err.code !== "ERR_CANCELED"
                ) {
                    console.error("Recent Blogs Error:", err);
                }

            }

        };


        fetchRecentBlogs();

        return () => {
            controller.abort();
        };

    }, [blog?.id]);


    /* =========================================
       GET CURRENT ARTICLE URL SLUG

       SUBCATEGORY FIRST
       CATEGORY SECOND
    ========================================= */

    const categorySlug = useMemo(() => {

        if (!blog) return "";

        return getArticleCategorySlug(
            blog,
            categories,
            subcategories
        );

    }, [blog, categories, subcategories]);


    /* =========================================
       ARTICLE URL
    ========================================= */

    const articleUrl = categorySlug
        ? `/${categorySlug}/${slug}`
        : `/blog/${slug}`;


    /* =========================================
       GENERATE TABLE OF CONTENTS
       FROM DATABASE HTML
    ========================================= */

    useEffect(() => {

        if (!blog || !articleRef.current) {
            return;
        }

        const headings = articleRef.current.querySelectorAll(
            "h2, h3"
        );

        const tocSections = [];

        let currentSection = null;

        headings.forEach((heading, index) => {

            const headingText = heading.textContent.trim();

            if (!headingText) {
                return;
            }

            let headingId = heading.id;

            if (!headingId) {

                headingId = `article-section-${index + 1}`;

                heading.id = headingId;

            }

            const headingData = {
                id: headingId,
                heading: headingText,
                subsections: []
            };

            if (heading.tagName === "H2") {

                currentSection = headingData;

                tocSections.push(currentSection);

            } else if (heading.tagName === "H3") {

                if (currentSection) {

                    currentSection.subsections.push(headingData);

                } else {

                    tocSections.push(headingData);

                }

            }

        });

        setSections(tocSections);

    }, [blog]);


    /* =========================================
       SHARE ARTICLE
    ========================================= */

    const handleShare = async () => {

        const shareData = {
            title: blog?.blog_heading || "EnglishTraveller Blog",
            url: `${window.location.origin}${articleUrl}`
        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else {

                await navigator.clipboard.writeText(shareData.url);

                alert("Blog link copied successfully!");

            }

        } catch (err) {

            if (err.name !== "AbortError") {
                console.error("Share Error:", err);
            }

        }

    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (

            <div className="detail-not-found">

                <h2>Loading Blog...</h2>

            </div>

        );

    }


    /* =========================================
       BLOG NOT FOUND
    ========================================= */

    if (error || !blog) {

        return (

            <div className="detail-not-found">

                <h2>Blog Not Found</h2>

                <p>
                    {error ||
                        "Sorry, the blog you are looking for is not available."}
                </p>

                <Link to="/blog">
                    Back to Blogs
                </Link>

            </div>

        );

    }


    /* =========================================
       BREADCRUMB LABEL

       SUBCATEGORY FIRST
       CATEGORY SECOND
    ========================================= */

    const blogSubcategoryId = String(
        getBlogSubcategoryId(blog) ?? ""
    );

    const matchedSubcategory = blogSubcategoryId
        ? subcategories.find(
            (subcategory) =>
                String(getSubcategoryId(subcategory) ?? "") ===
                blogSubcategoryId
        )
        : null;

    const blogCategoryId = String(
        getBlogCategoryId(blog) ?? ""
    );

    const matchedCategory = blogCategoryId
        ? categories.find(
            (category) =>
                String(getCategoryId(category) ?? "") ===
                blogCategoryId
        )
        : null;

    const breadcrumbLabel =
        blog.subcategory_name ||
        blog.subcategory?.name ||
        blog.subcategory?.subcategory_name ||
        getSubcategoryName(matchedSubcategory) ||
        blog.category_name ||
        blog.category?.name ||
        blog.category?.category_name ||
        getCategoryName(matchedCategory) ||
        "Blog";


    /* =========================================
       BLOG DETAIL PAGE UI
    ========================================= */

    return (

        <div className="blog-detail-page">


            {/* BLOG HERO */}

            <section className="detail-hero">

                <div className="detail-breadcrumb">

                    <Link to="/">
                        Home
                    </Link>

                    <span>&gt;</span>

                    <Link to={categorySlug ? `/${categorySlug}` : "/blog"}>
                        {breadcrumbLabel}
                    </Link>

                    <span>&gt;</span>

                    <span>{blog.blog_heading}</span>

                </div>


                <div className="detail-title-card">

                    <h1>
                        {blog.blog_heading}
                    </h1>

                </div>

            </section>


            {/* BLOG DETAIL CONTENT */}

            <main className="detail-main-container">


                {/* MAIN ARTICLE */}

                <BlogArticle
                    blog={blog}
                    articleRef={articleRef}
                    onShare={handleShare}
                />


                {/* SIDEBAR */}

                <aside className="detail-sidebar">


                    {/* TABLE OF CONTENTS */}

                    <TableOfContents
                        sections={sections}
                    />


                    {/* RECENT POSTS */}

                    <RecentPosts
                        posts={recentPosts}
                        categories={categories}
                        subcategories={subcategories}
                    />


                </aside>


            </main>


        </div>

    );

};

export default BlogDetail;