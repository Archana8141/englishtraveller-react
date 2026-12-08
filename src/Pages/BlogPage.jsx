
import React, {
    useEffect,
    useMemo,
    useState
} from "react";

import { Link, useParams } from "react-router-dom";

import API from "../api/axios";

import "./BlogPage.css";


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
   NORMALIZERS
========================================= */

const normalizeText = (value = "") =>
    String(value)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, "");

const normalizeId = (value) => {
    if (value === null || value === undefined || value === "") {
        return "";
    }

    return String(value).trim();
};

const slugify = (value = "") =>
    String(value)
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");


/* =========================================
   CATEGORY HELPERS
========================================= */

const getCategoryId = (category) =>
    category?.id ??
    category?.category_id ??
    category?.categoryId;

const getCategoryName = (category) =>
    category?.name ||
    category?.category_name ||
    category?.title ||
    "";

const getCategorySlug = (category) =>
    category?.slug ||
    category?.category_slug ||
    category?.category_url ||
    "";

const getSubcategoryId = (subcategory) =>
    subcategory?.id ??
    subcategory?.subcategory_id ??
    subcategory?.subcategoryId;

const getSubcategoryName = (subcategory) =>
    subcategory?.name ||
    subcategory?.subcategory_name ||
    subcategory?.title ||
    "";

const getSubcategorySlug = (subcategory) =>
    subcategory?.slug ||
    subcategory?.subcategory_slug ||
    subcategory?.subcategory_url ||
    "";

const getParentCategoryId = (subcategory) =>
    subcategory?.category_id ??
    subcategory?.categoryId ??
    subcategory?.category?.id ??
    subcategory?.parent_category_id;


/* =========================================
   BLOG HELPERS
========================================= */

const getBlogCategoryId = (blog) =>
    blog?.category_id ??
    blog?.categoryId ??
    blog?.category?.id ??
    blog?.category?.category_id;

const getBlogSubcategoryId = (blog) =>
    blog?.subcategory_id ??
    blog?.subcategoryId ??
    blog?.subcategory?.id ??
    blog?.subcategory?.subcategory_id;

const getBlogCategoryName = (blog) =>
    blog?.category_name ||
    blog?.category?.name ||
    blog?.category?.category_name ||
    "";

const getBlogCategorySlug = (blog) =>
    blog?.category_slug ||
    blog?.category_url ||
    blog?.category?.slug ||
    blog?.category?.category_slug ||
    "";

const getBlogSubcategoryName = (blog) =>
    blog?.subcategory_name ||
    blog?.subcategory?.name ||
    blog?.subcategory?.subcategory_name ||
    "";

const getBlogSubcategorySlug = (blog) =>
    blog?.subcategory_slug ||
    blog?.subcategory_url ||
    blog?.subcategory?.slug ||
    blog?.subcategory?.subcategory_slug ||
    "";


/* =========================================
   OLD BLOG EXCLUSION
========================================= */

const isOldBlog = (name = "", slug = "") =>
    normalizeText(name) === "oldblog" ||
    normalizeText(slug) === "oldblog";


/* =========================================
   PUBLISHED BLOG CHECK
========================================= */

const isPublishedBlog = (blog) => {
    if (
        blog?.is_draft === undefined ||
        blog?.is_draft === null
    ) {
        return true;
    }

    const value = String(blog.is_draft).toLowerCase();

    return (
        value === "0" ||
        value === "false" ||
        value === "published"
    );
};


/* =========================================
   CUSTOM INTRODUCTION CONTENT
========================================= */

const INTRO_CONTENT = {

    deals: {
        title: "Deals",
        paragraphs: [
            "Travel booking is incomplete without deals. Great deals allow you to keep track of your budget while planning your dream trip. Our deals section combines useful resources on seasonal promotions, flight offers, discounted fares and holiday coupons so you can save on your travels. Explore our deal-related guides to find offers that suit your trip, whether you are planning a vacation, looking for affordable flights or arranging a last-minute getaway.",
            "Travelers can compare prices, available flight options and discounts before planning their next journey. Whether you are considering a domestic escape or an international adventure, explore our latest deals and travel resources to help plan your upcoming trip."
        ]
    },

    airlinepolicies: {
        title: "Airline Policies",
        paragraphs: [
            "Every airline has its own policies and guidelines for passengers. Understanding these policies before travelling can help you prepare for your journey. Explore our airline policy guides to learn about important travel rules and requirements.",
            "Find helpful information about airline baggage rules, cancellations, refunds, check-in procedures, flight changes and other passenger policies. Read our guides to understand the requirements before booking or travelling with an airline."
        ]
    },

    baggagerules: {
        title: "Baggage Rules",
        paragraphs: [
            "Understanding baggage rules before your flight can help you prepare for a smooth journey. Airlines may have different requirements for cabin baggage, checked baggage, weight limits and restricted items.",
            "Explore our baggage guides to learn about baggage allowances, luggage restrictions, excess baggage charges and other important information before travelling."
        ]
    },

    cancellationpolicy: {
        title: "Cancellation Policy",
        paragraphs: [
            "Understanding an airline's cancellation policy is important before making a flight reservation. Cancellation rules, fees and refund eligibility can vary depending on the airline and ticket type.",
            "Explore our cancellation policy guides to understand flight cancellation procedures, applicable charges, refund conditions and other important details before changing your travel plans."
        ]
    },

    refundpolicy: {
        title: "Refund Policy",
        paragraphs: [
            "Knowing the refund policy before booking a flight can help you understand your options if your travel plans change. Refund conditions may depend on the airline, fare type and reason for cancellation.",
            "Explore our refund guides for information about refund eligibility, processing procedures, cancellation charges and other important airline refund requirements."
        ]
    },

    flightdeals: {
        title: "Flight Deals",
        paragraphs: [
            "Discover helpful flight deal guides and explore different ways to find affordable airfares for your upcoming journey. Compare available options and learn about offers that may suit your travel plans and budget.",
            "Whether you are planning a domestic trip or an international vacation, explore our flight deal resources to stay informed about fares, promotions and travel booking opportunities."
        ]
    },

    flightchanges: {
        title: "Flight Changes",
        paragraphs: [
            "Explore our flight change guides to understand airline rules, ticket modification options and the requirements for changing your travel dates or flight details.",
            "Learn about applicable fees, airline procedures and important information to consider before making changes to your flight reservation."
        ]
    },

    checkin: {
        title: "Check-in",
        paragraphs: [
            "Prepare for your journey by understanding airline check-in procedures, online check-in options, airport requirements and important travel documentation.",
            "Explore our check-in guides to learn about check-in deadlines, boarding passes and other useful information before reaching the airport."
        ]
    }

};


/* =========================================
   DESCRIPTION HELPERS
========================================= */

const stripHtml = (value = "") =>
    String(value)
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, " ")
        .trim();

const getPageIntroduction = (
    slug,
    title,
    parentCategory,
    selectedItem
) => {

    const customContent = INTRO_CONTENT[normalizeText(slug)];

    if (customContent) {
        return customContent;
    }

    const apiDescription = stripHtml(
        selectedItem?.description ||
        selectedItem?.category_description ||
        selectedItem?.subcategory_description ||
        selectedItem?.meta_description ||
        selectedItem?.paragraph ||
        ""
    );

    if (apiDescription) {
        return {
            title,
            paragraphs: [apiDescription]
        };
    }

    const pageName = title || "Travel Guides";

    if (parentCategory) {
        return {
            title: pageName,
            paragraphs: [
                `Explore our ${pageName} guides in the ${parentCategory} section. Find useful travel information, helpful tips and important details to help you prepare for your upcoming journey.`,
                `Browse our latest articles related to ${pageName} and discover information that can help you make informed travel plans.`
            ]
        };
    }

    return {
        title: pageName,
        paragraphs: [
            `Explore our ${pageName} resources and discover helpful information, travel guides and useful tips related to your travel plans.`,
            `Browse our latest ${pageName} articles to learn more about important travel information and make better-informed decisions before your next journey.`
        ]
    };
};


/* =========================================
   DATE FORMAT
========================================= */

const formatDate = (date) => {
    if (!date) return "";

    const dateValue = new Date(date);

    if (Number.isNaN(dateValue.getTime())) return "";

    return dateValue.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "2-digit"
    });
};


/* =========================================
   BLOG DETAIL URL
   SUBCATEGORY FIRST
   CATEGORY SECOND
========================================= */

const getBlogDetailUrl = (blog) => {

    const urlSlug =
        blog.subcategorySlug ||
        (blog.subcategoryName
            ? slugify(blog.subcategoryName)
            : "") ||
        blog.categorySlug ||
        slugify(blog.categoryName) ||
        "blog";

    return `/${urlSlug}/${blog.slug}`;
};


/* =========================================
   BLOG PAGE
========================================= */

const BlogPage = () => {

    const { slug } = useParams();

    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH ALL DATA
    ========================================= */

    useEffect(() => {

        const controller = new AbortController();

        const fetchPageData = async () => {

            try {

                setLoading(true);
                setError("");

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

                const blogRecords = getArrayFromResponse(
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

                if (controller.signal.aborted) return;

                if (!Array.isArray(blogRecords)) {
                    throw new Error("Invalid blog data received.");
                }


                /* =================================
                   FIND OLD BLOG CATEGORY IDS
                ================================= */

                const oldBlogCategoryIds = new Set(

                    categoryRecords

                        .filter((category) =>
                            isOldBlog(
                                getCategoryName(category),
                                getCategorySlug(category)
                            )
                        )

                        .map((category) =>
                            normalizeId(getCategoryId(category))
                        )

                        .filter(Boolean)

                );


                /* =================================
                   FORMAT BLOGS
                   MATCH CATEGORY AND SUBCATEGORY
                ================================= */

                const formattedBlogs = blogRecords

                    .filter((blog) => {

                        const language = String(
                            blog.language || "en"
                        ).toLowerCase();

                        return (
                            language === "en" &&
                            isPublishedBlog(blog)
                        );

                    })

                    .map((blog) => {

                        /* MATCH CATEGORY */

                        const categoryId = getBlogCategoryId(blog);

                        const matchedCategory = categoryRecords.find(
                            (category) =>
                                normalizeId(getCategoryId(category)) ===
                                normalizeId(categoryId)
                        );

                        const categoryName =
                            getBlogCategoryName(blog) ||
                            getCategoryName(matchedCategory);

                        const categorySlug =
                            getBlogCategorySlug(blog) ||
                            getCategorySlug(matchedCategory) ||
                            slugify(categoryName);


                        /* MATCH SUBCATEGORY */

                        const subcategoryId =
                            getBlogSubcategoryId(blog);

                        const matchedSubcategory = subcategoryRecords.find(
                            (subcategory) =>
                                normalizeId(getSubcategoryId(subcategory)) ===
                                normalizeId(subcategoryId)
                        );

                        const subcategoryName =
                            getBlogSubcategoryName(blog) ||
                            getSubcategoryName(matchedSubcategory);

                        const subcategorySlug =
                            getBlogSubcategorySlug(blog) ||
                            getSubcategorySlug(matchedSubcategory) ||
                            slugify(subcategoryName);


                        return {

                            id: blog.id ?? blog.blog_id,

                            title:
                                blog.blog_heading ||
                                blog.title ||
                                "",

                            description:
                                blog.blog_description ||
                                blog.description ||
                                "",

                            image: blog.image || "",

                            alt:
                                blog.alt_tag ||
                                blog.blog_heading ||
                                "Travel Blog",

                            date:
                                blog.published_at ||
                                blog.created_at ||
                                "",

                            slug:
                                blog.blog_url ||
                                blog.slug ||
                                "",

                            categoryId,
                            categoryName,
                            categorySlug,

                            subcategoryId,
                            subcategoryName,
                            subcategorySlug

                        };

                    });


                /* =================================
                   REMOVE DUPLICATES
                ================================= */

                const uniqueBlogs = Array.from(

                    new Map(

                        formattedBlogs.map((blog, index) => [
                            normalizeId(blog.id) || `blog-${index}`,
                            blog
                        ])

                    ).values()

                );


                /* =================================
                   EXCLUDE OLD BLOG ONLY
                ================================= */

                const validBlogs = uniqueBlogs.filter((blog) => {

                    const categoryId = normalizeId(blog.categoryId);

                    const belongsToOldBlog =
                        oldBlogCategoryIds.has(categoryId) ||
                        isOldBlog(
                            blog.categoryName,
                            blog.categorySlug
                        );

                    return (
                        blog.title.trim() !== "" &&
                        blog.slug.trim() !== "" &&
                        !belongsToOldBlog
                    );

                });


                /* =================================
                   SORT NEWEST FIRST
                ================================= */

                validBlogs.sort((a, b) => {

                    const dateA = new Date(a.date).getTime() || 0;
                    const dateB = new Date(b.date).getTime() || 0;

                    return dateB - dateA;

                });


                /* DEBUG */

                console.log("Categories:", categoryRecords);
                console.log("Subcategories:", subcategoryRecords);
                console.log("Published blogs:", validBlogs);

                console.table(
                    validBlogs.map((blog) => ({
                        title: blog.title,
                        categoryId: blog.categoryId,
                        subcategoryId: blog.subcategoryId,
                        categoryName: blog.categoryName,
                        categorySlug: blog.categorySlug,
                        subcategoryName: blog.subcategoryName,
                        subcategorySlug: blog.subcategorySlug,
                        blogSlug: blog.slug,
                        finalURL: getBlogDetailUrl(blog)
                    }))
                );

                setBlogs(validBlogs);
                setCategories(categoryRecords);
                setSubcategories(subcategoryRecords);

            } catch (err) {

                if (
                    err.name === "CanceledError" ||
                    err.code === "ERR_CANCELED" ||
                    err.name === "AbortError"
                ) {
                    return;
                }

                console.error("Blog fetch error:", err);

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load blogs."
                );

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        };


        fetchPageData();

        return () => controller.abort();

    }, []);


    /* =========================================
       RESET SEARCH WHEN SLUG CHANGES
    ========================================= */

    useEffect(() => {
        setSearchTerm("");
    }, [slug]);


    /* =========================================
       FIND CURRENT SUBCATEGORY OR CATEGORY

       SUBCATEGORY FIRST
       CATEGORY SECOND
    ========================================= */

    const currentPage = useMemo(() => {

        if (!slug) {
            return {
                found: true,
                type: "all",
                title: "Blogs",
                categoryId: null,
                subcategoryId: null,
                parentCategoryName: "",
                selectedItem: null
            };
        }

        const currentSlug = normalizeText(slug);


        /* FIRST PRIORITY: SUBCATEGORY */

        const selectedSubcategory = subcategories.find(
            (subcategory) => {

                return (
                    normalizeText(getSubcategorySlug(subcategory)) ===
                        currentSlug ||
                    normalizeText(slugify(getSubcategoryName(subcategory))) ===
                        currentSlug
                );

            }
        );

        if (selectedSubcategory) {

            const parentCategoryId =
                getParentCategoryId(selectedSubcategory);

            const parentCategory = categories.find((category) =>
                normalizeId(getCategoryId(category)) ===
                normalizeId(parentCategoryId)
            );

            if (
                !parentCategory ||
                isOldBlog(
                    getCategoryName(parentCategory),
                    getCategorySlug(parentCategory)
                )
            ) {
                return {
                    found: false,
                    type: "not-found"
                };
            }

            return {
                found: true,
                type: "subcategory",
                title: getSubcategoryName(selectedSubcategory),
                categoryId: getCategoryId(parentCategory),
                subcategoryId: getSubcategoryId(selectedSubcategory),
                parentCategoryName: getCategoryName(parentCategory),
                selectedItem: selectedSubcategory
            };

        }


        /* SECOND PRIORITY: CATEGORY */

        const selectedCategory = categories.find((category) => {

            return (
                normalizeText(getCategorySlug(category)) === currentSlug &&
                !isOldBlog(
                    getCategoryName(category),
                    getCategorySlug(category)
                )
            );

        });

        if (selectedCategory) {

            return {
                found: true,
                type: "category",
                title: getCategoryName(selectedCategory),
                categoryId: getCategoryId(selectedCategory),
                subcategoryId: null,
                parentCategoryName: "",
                selectedItem: selectedCategory
            };

        }

        return {
            found: false,
            type: "not-found"
        };

    }, [slug, categories, subcategories]);


    /* =========================================
       CATEGORY / SUBCATEGORY INTRODUCTION
    ========================================= */

    const pageIntroduction = useMemo(() => {

        if (!slug || !currentPage.found) {
            return {
                title: currentPage.title || "Blogs",
                paragraphs: []
            };
        }

        return getPageIntroduction(
            slug,
            currentPage.title,
            currentPage.parentCategoryName,
            currentPage.selectedItem
        );

    }, [slug, currentPage]);


    const pageTitle =
        pageIntroduction.title ||
        currentPage.title ||
        "Blogs";


    /* =========================================
       BLOG CATEGORY MATCHING
    ========================================= */

    const pageBlogs = useMemo(() => {

        if (!currentPage.found) return [];


        /* MAIN BLOG PAGE */

        if (currentPage.type === "all") {

            const blogCategory = categories.find((category) => {

                return (
                    normalizeText(getCategoryName(category)) === "blog" ||
                    normalizeText(getCategorySlug(category)) === "blog"
                );

            });

            if (!blogCategory) {
                console.warn("Blog category not found:", categories);
                return [];
            }

            const blogCategoryId = normalizeId(
                getCategoryId(blogCategory)
            );

            return blogs.filter((blog) => {

                return (
                    normalizeId(blog.categoryId) === blogCategoryId
                );

            });

        }


        /* CATEGORY PAGE */

        if (currentPage.type === "category") {

            const selectedCategoryId = normalizeId(
                currentPage.categoryId
            );

            const categorySubcategoryIds = new Set(

                subcategories

                    .filter((subcategory) => {

                        return (
                            normalizeId(
                                getParentCategoryId(subcategory)
                            ) === selectedCategoryId
                        );

                    })

                    .map((subcategory) =>
                        normalizeId(getSubcategoryId(subcategory))
                    )

                    .filter(Boolean)

            );

            return blogs.filter((blog) => {

                const blogCategoryId = normalizeId(blog.categoryId);
                const blogSubcategoryId = normalizeId(blog.subcategoryId);

                return (
                    blogCategoryId === selectedCategoryId ||
                    categorySubcategoryIds.has(blogSubcategoryId)
                );

            });

        }


        /* SUBCATEGORY PAGE */

        if (currentPage.type === "subcategory") {

            const selectedSubcategoryId = normalizeId(
                currentPage.subcategoryId
            );

            return blogs.filter((blog) => {

                return (
                    normalizeId(blog.subcategoryId) ===
                    selectedSubcategoryId
                );

            });

        }

        return [];

    }, [blogs, categories, subcategories, currentPage]);


    /* =========================================
       SEARCH WITHIN CURRENT PAGE
    ========================================= */

    const filteredBlogs = useMemo(() => {

        const search = searchTerm.trim().toLowerCase();

        if (!search) return pageBlogs;

        return pageBlogs.filter((blog) => {

            return (
                blog.title.toLowerCase().includes(search) ||
                stripHtml(blog.description).toLowerCase().includes(search)
            );

        });

    }, [pageBlogs, searchTerm]);


    /* =========================================
       BLOG IMAGE URL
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
       RENDER
    ========================================= */

    return (

        <div className="blog-page">

            <section className="blog-banner">

                <div className="blog-banner-overlay"></div>

                <div className="blog-banner-content">

                    <h1>{pageTitle}</h1>

                </div>

            </section>


            <section className="blog-section">

                <div className="blog-container">


                    {/* BREADCRUMB AND SEARCH */}

                    <div className="blog-topbar">

                        <div className="blog-breadcrumb">

                            <Link to="/">
                                Home
                            </Link>

                            <span>&gt;</span>

                            {currentPage.parentCategoryName && (

                                <>
                                    <span>
                                        {currentPage.parentCategoryName}
                                    </span>

                                    <span>&gt;</span>
                                </>

                            )}

                            <span>{pageTitle}</span>

                        </div>


                        <div className="blog-search">

                            <input
                                type="search"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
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


                    {/* INTRODUCTION */}

                    {!loading &&
                        !error &&
                        currentPage.found &&
                        pageIntroduction.paragraphs.length > 0 && (

                            <div className="blog-intro">

                                {pageIntroduction.paragraphs.map(
                                    (paragraph, index) => (

                                        <p key={index}>
                                            {paragraph}
                                        </p>

                                    )
                                )}

                            </div>

                        )}


                    {/* BLOG GRID */}

                    <div className="blog-grid">

                        {loading ? (

                            <div className="blog-no-results">
                                <h3>Loading Blogs...</h3>
                            </div>

                        ) : error ? (

                            <div className="blog-no-results">

                                <h3>Unable to Load Blogs</h3>

                                <p>{error}</p>

                            </div>

                        ) : !currentPage.found ? (

                            <div className="blog-no-results">

                                <h3>Page Not Found</h3>

                                <p>
                                    The requested category or subcategory
                                    could not be found.
                                </p>

                            </div>

                        ) : filteredBlogs.length > 0 ? (

                            filteredBlogs.map((blog) => {

                                const blogDetailUrl =
                                    getBlogDetailUrl(blog);

                                return (

                                    <article
                                        className="blog-card"
                                        key={blog.id || blog.slug}
                                    >

                                        <Link
                                            to={blogDetailUrl}
                                            className="blog-image-link"
                                        >

                                            {blog.image && (

                                                <img
                                                    src={getImageUrl(blog.image)}
                                                    alt={blog.alt}
                                                    className="blog-card-image"
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display =
                                                            "none";
                                                    }}
                                                />

                                            )}

                                        </Link>


                                        <div className="blog-card-content">

                                            <span className="blog-date">

                                                Published on:{" "}

                                                {formatDate(blog.date)}

                                            </span>


                                            <h2>

                                                <Link to={blogDetailUrl}>
                                                    {blog.title}
                                                </Link>

                                            </h2>


                                            <Link
                                                to={blogDetailUrl}
                                                className="blog-read-more"
                                            >

                                                Read More

                                                <span className="read-more-icon">
                                                    ↗
                                                </span>

                                            </Link>

                                        </div>

                                    </article>

                                );

                            })

                        ) : (

                            <div className="blog-no-results">

                                <h3>No Blogs Found</h3>

                                <p>
                                    There are currently no published blogs
                                    available in this category or subcategory.
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            </section>

        </div>

    );

};

export default BlogPage;
