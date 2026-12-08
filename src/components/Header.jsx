
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/axios";
import "./Header.css";

/* =========================================
   SEARCH ICON
========================================= */

const SearchIcon = ({ size = 20 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <circle
            cx="11"
            cy="11"
            r="7"
            stroke="currentColor"
            strokeWidth="2"
        />

        <path
            d="M20 20L16.65 16.65"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </svg>
);

/* =========================================
   API RESPONSE HELPER
========================================= */

const getArrayFromResponse = (response, key) => {
    const data = response?.data;

    if (Array.isArray(data)) return data;

    if (Array.isArray(data?.[key])) return data[key];

    if (Array.isArray(data?.data)) return data.data;

    if (Array.isArray(data?.data?.[key])) {
        return data.data[key];
    }

    return [];
};

/* =========================================
   TEXT NORMALIZER
========================================= */

const normalizeText = (value = "") => {
    return String(value)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, "");
};

/* =========================================
   ID NORMALIZER
========================================= */

const normalizeId = (value) => {
    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "";
    }

    return String(value).trim();
};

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

/* =========================================
   SUBCATEGORY HELPERS
========================================= */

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

const getSubcategoryParentId = (subcategory) =>
    subcategory?.category_id ??
    subcategory?.categoryId ??
    subcategory?.category?.id ??
    subcategory?.parent_category_id;

/* =========================================
   EXCLUDE OLD BLOG ONLY
========================================= */

const isExcludedItem = (name = "", slug = "") => {
    return (
        normalizeText(name) === "oldblog" ||
        normalizeText(slug) === "oldblog"
    );
};

/* =========================================
   SEARCH RESULTS
========================================= */

const SearchResults = ({ results, loading, active }) => {
    if (!active) return null;

    return (
        <div className="search-dropdown active">

            {loading ? (
                <div className="search-dropdown-loading">
                    Searching...
                </div>
            ) : results.length === 0 ? (
                <div className="search-dropdown-empty">
                    No results found
                </div>
            ) : (
                results.map((blog, index) => (
                    <Link
                        to={
                            blog.url ||
                            `/blog/${blog.blog_url || blog.slug}`
                        }
                        className="search-dropdown-item"
                        key={blog.id || blog.blog_id || index}
                    >

                        {blog.image && (
                            <img
                                src={blog.image}
                                alt=""
                                loading="lazy"
                            />
                        )}

                        <span>
                            {blog.title || blog.blog_heading}
                        </span>

                    </Link>
                ))
            )}

        </div>
    );
};

/* =========================================
   HEADER COMPONENT
========================================= */

const Header = ({
    searchUrl = "/search",
    ajaxSearchUrl = "/search/ajax",
}) => {

    /* =========================================
       STATES
    ========================================= */

    const [categories, setCategories] = useState([]);

    const [categoriesLoading, setCategoriesLoading] =
        useState(true);

    const [categoryError, setCategoryError] =
        useState("");

    const [mobileSearchOpen, setMobileSearchOpen] =
        useState(false);

    const [desktopQuery, setDesktopQuery] = useState("");
    const [mobileQuery, setMobileQuery] = useState("");

    const [desktopResults, setDesktopResults] = useState([]);
    const [mobileResults, setMobileResults] = useState([]);

    const [desktopLoading, setDesktopLoading] = useState(false);
    const [mobileLoading, setMobileLoading] = useState(false);

    const [desktopActive, setDesktopActive] = useState(false);
    const [mobileActive, setMobileActive] = useState(false);

    /* =========================================
       REFS
    ========================================= */

    const searchWrapperRef = useRef(null);
    const toggleRef = useRef(null);
    const navbarRef = useRef(null);

    /* =========================================
       FETCH CATEGORIES AND SUBCATEGORIES
    ========================================= */

    useEffect(() => {
        const controller = new AbortController();

        const fetchCategories = async () => {
            try {
                setCategoriesLoading(true);
                setCategoryError("");

                const [
                    categoryResponse,
                    subcategoryResponse,
                ] = await Promise.all([
                    API.get("/categories", {
                        signal: controller.signal,
                    }),

                    API.get("/subcategories", {
                        signal: controller.signal,
                    }),
                ]);

                const categoryData = getArrayFromResponse(
                    categoryResponse,
                    "categories"
                );

                const subcategoryData = getArrayFromResponse(
                    subcategoryResponse,
                    "subcategories"
                );

                console.log(
                    "Backend Categories:",
                    categoryData
                );

                console.log(
                    "Backend Subcategories:",
                    subcategoryData
                );

                /* =================================
                   FORMAT CATEGORIES
                ================================= */

                const formattedCategories = categoryData
                    .filter((category) => {
                        const name = getCategoryName(category);
                        const slug = getCategorySlug(category);

                        return (
                            getCategoryId(category) !== undefined &&
                            getCategoryId(category) !== null &&
                            name &&
                            slug &&
                            !isExcludedItem(name, slug)
                        );
                    })
                    .map((category) => {
                        const categoryId = getCategoryId(category);

                        const categoryName =
                            getCategoryName(category);

                        const categorySlug =
                            getCategorySlug(category);

                        /* =================================
                           MATCH SUBCATEGORIES WITH PARENT
                        ================================= */

                        const matchedSubcategories =
                            subcategoryData
                                .filter((subcategory) => {
                                    const parentCategoryId =
                                        getSubcategoryParentId(
                                            subcategory
                                        );

                                    return (
                                        normalizeId(parentCategoryId) ===
                                        normalizeId(categoryId)
                                    );
                                })
                                .filter((subcategory) => {
                                    const name =
                                        getSubcategoryName(subcategory);

                                    const slug =
                                        getSubcategorySlug(subcategory);

                                    return (
                                        getSubcategoryId(subcategory) !==
                                            undefined &&
                                        getSubcategoryId(subcategory) !==
                                            null &&
                                        name &&
                                        slug &&
                                        !isExcludedItem(name, slug)
                                    );
                                })
                                .map((subcategory) => ({
                                    id: getSubcategoryId(subcategory),

                                    name: getSubcategoryName(
                                        subcategory
                                    ),

                                    slug: getSubcategorySlug(
                                        subcategory
                                    ),
                                }));

                        return {
                            id: categoryId,
                            name: categoryName,
                            slug: categorySlug,
                            subcategories: matchedSubcategories,
                        };
                    });

                if (!controller.signal.aborted) {
                    setCategories(formattedCategories);

                    console.log(
                        "Final Header Categories:",
                        formattedCategories
                    );
                }

            } catch (error) {
                if (
                    error.name === "CanceledError" ||
                    error.code === "ERR_CANCELED" ||
                    error.name === "AbortError"
                ) {
                    return;
                }

                console.error(
                    "Header Categories Error:",
                    error
                );

                if (!controller.signal.aborted) {
                    setCategoryError(
                        "Unable to load categories"
                    );

                    setCategories([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setCategoriesLoading(false);
                }
            }
        };

        fetchCategories();

        return () => controller.abort();

    }, []);

    /* =========================================
       CLOSE MOBILE SEARCH ON OUTSIDE CLICK
    ========================================= */

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                searchWrapperRef.current &&
                !searchWrapperRef.current.contains(event.target) &&
                toggleRef.current &&
                !toggleRef.current.contains(event.target)
            ) {
                setMobileSearchOpen(false);
            }
        };

        document.addEventListener(
            "click",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "click",
                handleClickOutside
            );
        };
    }, []);

    /* =========================================
       CLOSE MOBILE NAVBAR
    ========================================= */

    const closeMobileMenu = () => {
        const navbar = navbarRef.current;

        if (navbar && window.bootstrap) {
            const collapse =
                window.bootstrap.Collapse.getInstance(navbar);

            if (collapse) {
                collapse.hide();
            }
        }
    };

    /* =========================================
       DESKTOP LIVE SEARCH
    ========================================= */

    useEffect(() => {
        const query = desktopQuery.trim();

        if (query.length < 2) {
            setDesktopResults([]);
            setDesktopActive(false);
            setDesktopLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setDesktopLoading(true);
            setDesktopActive(true);

            try {
                const response = await fetch(
                    `${ajaxSearchUrl}?q=${encodeURIComponent(query)}`,
                    {
                        signal: controller.signal,

                        headers: {
                            "X-Requested-With": "XMLHttpRequest",
                            Accept: "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        "Search request failed"
                    );
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error(
                        "Invalid search response"
                    );
                }

                const filteredResults = data.filter((blog) => {
                    const categoryName =
                        blog.category_name ||
                        blog.category?.name ||
                        blog.category ||
                        "";

                    const categorySlug =
                        blog.category_slug ||
                        blog.category_url ||
                        blog.category?.slug ||
                        "";

                    return !isExcludedItem(
                        categoryName,
                        categorySlug
                    );
                });

                setDesktopResults(filteredResults);

            } catch (error) {
                if (
                    error.name !== "AbortError" &&
                    error.name !== "CanceledError"
                ) {
                    console.error(
                        "Desktop search error:",
                        error
                    );

                    setDesktopResults([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setDesktopLoading(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [desktopQuery, ajaxSearchUrl]);

    /* =========================================
       MOBILE LIVE SEARCH
    ========================================= */

    useEffect(() => {
        const query = mobileQuery.trim();

        if (query.length < 2) {
            setMobileResults([]);
            setMobileActive(false);
            setMobileLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setMobileLoading(true);
            setMobileActive(true);

            try {
                const response = await fetch(
                    `${ajaxSearchUrl}?q=${encodeURIComponent(query)}`,
                    {
                        signal: controller.signal,

                        headers: {
                            "X-Requested-With": "XMLHttpRequest",
                            Accept: "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        "Search request failed"
                    );
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error(
                        "Invalid search response"
                    );
                }

                const filteredResults = data.filter((blog) => {
                    const categoryName =
                        blog.category_name ||
                        blog.category?.name ||
                        blog.category ||
                        "";

                    const categorySlug =
                        blog.category_slug ||
                        blog.category_url ||
                        blog.category?.slug ||
                        "";

                    return !isExcludedItem(
                        categoryName,
                        categorySlug
                    );
                });

                setMobileResults(filteredResults);

            } catch (error) {
                if (
                    error.name !== "AbortError" &&
                    error.name !== "CanceledError"
                ) {
                    console.error(
                        "Mobile search error:",
                        error
                    );

                    setMobileResults([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setMobileLoading(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [mobileQuery, ajaxSearchUrl]);

    /* =========================================
       RENDER HEADER
    ========================================= */

    return (
        <header className="main-header">

            <div className="container">

                <nav className="navbar navbar-expand-lg">

                    {/* LOGO */}

                    <Link
                        className="navbar-brand"
                        to="/"
                        onClick={closeMobileMenu}
                    >
                        <img
                            src="/images/logo.png"
                            alt="English Traveller Logo"
                        />
                    </Link>

                    {/* MOBILE ACTIONS */}

                    <div className="mobile-header-actions">

                        <button
                            type="button"
                            className="mobile-search-toggle"
                            ref={toggleRef}
                            onClick={() =>
                                setMobileSearchOpen((prev) => !prev)
                            }
                            aria-label="Search"
                            aria-expanded={mobileSearchOpen}
                            aria-controls="mobileSearchWrapper"
                        >
                            <SearchIcon size={22} />
                        </button>

                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                            aria-controls="navbarNav"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                    </div>

                    {/* NAVIGATION */}

                    <div
                        className="collapse navbar-collapse"
                        id="navbarNav"
                        ref={navbarRef}
                    >

                        <ul className="navbar-nav mx-auto">

                            {categoriesLoading ? (
                                <li className="nav-item">
                                    <span className="nav-link">
                                        Loading...
                                    </span>
                                </li>
                            ) : categoryError ? (
                                <li className="nav-item">
                                    <span className="nav-link">
                                        Categories unavailable
                                    </span>
                                </li>
                            ) : (
                                categories.map((category) => {
                                    const subcategories =
                                        category.subcategories || [];

                                    return (
                                        <li
                                            className={
                                                subcategories.length > 0
                                                    ? "nav-item dropdown"
                                                    : "nav-item"
                                            }
                                            key={category.id}
                                        >

                                            {subcategories.length > 0 ? (
                                                <>
                                                    {/* CATEGORY LINK */}

                                                    <Link
                                                        className="nav-link dropdown-toggle"
                                                        to={`/${category.slug}`}
                                                        id={`dropdown-${category.id}`}
                                                        role="button"
                                                        data-bs-toggle="dropdown"
                                                        aria-expanded="false"
                                                        onClick={closeMobileMenu}
                                                    >
                                                        {category.name}
                                                    </Link>

                                                    {/* SUBCATEGORY DROPDOWN */}

                                                    <ul
                                                        className="dropdown-menu"
                                                        aria-labelledby={`dropdown-${category.id}`}
                                                    >
                                                        {subcategories.map(
                                                            (subcategory) => (
                                                                <li
                                                                    key={subcategory.id}
                                                                >
                                                                    <Link
                                                                        className="dropdown-item"
                                                                        to={`/${subcategory.slug}`}
                                                                        onClick={closeMobileMenu}
                                                                    >
                                                                        {subcategory.name}
                                                                    </Link>
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                </>
                                            ) : (
                                                <Link
                                                    className="nav-link"
                                                    to={`/${category.slug}`}
                                                    onClick={closeMobileMenu}
                                                >
                                                    {category.name}
                                                </Link>
                                            )}

                                        </li>
                                    );
                                })
                            )}

                        </ul>

                        {/* DESKTOP SEARCH */}

                        <form
                            action={searchUrl}
                            method="GET"
                            className="header-search desktop-search"
                            autoComplete="off"
                        >

                            <input
                                type="text"
                                name="q"
                                placeholder="Search..."
                                value={desktopQuery}
                                onChange={(e) =>
                                    setDesktopQuery(e.target.value)
                                }
                                aria-label="Search"
                            />

                            <button
                                type="submit"
                                aria-label="Search"
                            >
                                <SearchIcon />
                            </button>

                            <SearchResults
                                results={desktopResults}
                                loading={desktopLoading}
                                active={desktopActive}
                            />

                        </form>

                        {/* PHONE */}

                        <a
                            href="tel:+18444263868"
                            className="phone-btn"
                        >
                            <img
                                src="/images/call-calling.png"
                                alt=""
                                className="phone-icon"
                                width="20"
                                height="20"
                            />

                            +1-844-426-3868
                        </a>

                    </div>

                </nav>

                {/* MOBILE SEARCH */}

                <div
                    className={`mobile-search-wrapper ${
                        mobileSearchOpen ? "active" : ""
                    }`}
                    id="mobileSearchWrapper"
                    ref={searchWrapperRef}
                >

                    <form
                        action={searchUrl}
                        method="GET"
                        className="mobile-search-form"
                        autoComplete="off"
                    >

                        <input
                            type="text"
                            name="q"
                            placeholder="Search..."
                            value={mobileQuery}
                            onChange={(e) =>
                                setMobileQuery(e.target.value)
                            }
                            aria-label="Search"
                        />

                        <button
                            type="submit"
                            aria-label="Search"
                        >
                            <SearchIcon />
                        </button>

                        <SearchResults
                            results={mobileResults}
                            loading={mobileLoading}
                            active={mobileActive}
                        />

                    </form>

                </div>

            </div>

        </header>
    );
};

export default Header;
