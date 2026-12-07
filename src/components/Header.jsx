
import React, { useEffect, useRef, useState } from "react";
import "./Header.css";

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
                    <a
                        href={blog.url}
                        className="search-dropdown-item"
                        key={blog.id || index}
                    >
                        {blog.image && (
                            <img
                                src={blog.image}
                                alt=""
                                loading="lazy"
                            />
                        )}
                        <span>{blog.title}</span>
                    </a>
                ))
            )}
        </div>
    );
};

const Header = ({
    categories = [],
    searchUrl = "/search",
    ajaxSearchUrl = "/search/ajax",
}) => {
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    const [desktopQuery, setDesktopQuery] = useState("");
    const [mobileQuery, setMobileQuery] = useState("");

    const [desktopResults, setDesktopResults] = useState([]);
    const [mobileResults, setMobileResults] = useState([]);

    const [desktopLoading, setDesktopLoading] = useState(false);
    const [mobileLoading, setMobileLoading] = useState(false);

    const [desktopActive, setDesktopActive] = useState(false);
    const [mobileActive, setMobileActive] = useState(false);

    const searchWrapperRef = useRef(null);
    const toggleRef = useRef(null);
    const navbarRef = useRef(null);

    // Close mobile search when clicking outside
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

        document.addEventListener("click", handleClickOutside);

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    // Close Bootstrap mobile menu when selecting a link
    const closeMobileMenu = () => {
        const navbar = navbarRef.current;

        if (navbar && window.bootstrap) {
            const collapse = window.bootstrap.Collapse.getInstance(navbar);

            if (collapse) {
                collapse.hide();
            }
        }
    };

    // Desktop live search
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
                    throw new Error("Search request failed");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid search response");
                }

                setDesktopResults(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Desktop search error:", error);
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

    // Mobile live search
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
                    throw new Error("Search request failed");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid search response");
                }

                setMobileResults(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Mobile search error:", error);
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

    return (
        <header className="main-header">
            <div className="container">

                {/* Navbar */}
                <nav className="navbar navbar-expand-lg">

                    {/* Logo */}
                    <a className="navbar-brand" href="/">
                        <img
                            src="/images/logo.png"
                            alt="English Traveller Logo"
                        />
                    </a>

                    {/* Mobile Actions */}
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

                    {/* Navigation */}
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNav"
                        ref={navbarRef}
                    >
                        <ul className="navbar-nav mx-auto">

                            {categories.map((category) => {
                                const subcategories =
                                    category.subcategories || [];

                                return subcategories.length > 0 ? (
                                    <li
                                        className="nav-item dropdown"
                                        key={category.id}
                                    >
                                        <a
                                            className="nav-link dropdown-toggle"
                                            href={`/category/${subcategories[0].slug}`}
                                            id={`dropdown-${category.slug}`}
                                            role="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                        >
                                            {category.name}
                                        </a>

                                        <ul
                                            className="dropdown-menu"
                                            aria-labelledby={`dropdown-${category.slug}`}
                                        >
                                            {subcategories.map((subcategory) => (
                                                <li key={subcategory.id}>
                                                    <a
                                                        className="dropdown-item"
                                                        href={`/category/${subcategory.slug}`}
                                                        onClick={closeMobileMenu}
                                                    >
                                                        {subcategory.name}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ) : (
                                    <li
                                        className="nav-item"
                                        key={category.id}
                                    >
                                        <a
                                            className="nav-link"
                                            href={`/category/${category.slug}`}
                                            onClick={closeMobileMenu}
                                        >
                                            {category.name}
                                        </a>
                                    </li>
                                );
                            })}

                        </ul>

                        {/* Desktop Search */}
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

                            <button type="submit" aria-label="Search">
                                <SearchIcon />
                            </button>

                            <SearchResults
                                results={desktopResults}
                                loading={desktopLoading}
                                active={desktopActive}
                            />
                        </form>

                        {/* Phone */}
                        <a href="tel:+18444263868" className="phone-btn">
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

                {/* Mobile Search */}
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

                        <button type="submit" aria-label="Search">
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
