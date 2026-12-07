
import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";
import MobileStickyFooter from "../components/MobileStickyFooter";

function MainLayout() {

    const categories = [
        {
            id: 1,
            name: "Destinations",
            slug: "destinations",
            subcategories: [
                { id: 11, name: "Europe", slug: "europe" },
                { id: 12, name: "Asia", slug: "asia" },
            ],
        },
        {
            id: 2,
            name: "Travel Tips",
            slug: "travel-tips",
            subcategories: [],
        },
    ];

    return (
        <>
            <Header
                categories={categories}
                searchUrl="/search"
                ajaxSearchUrl="/search/ajax"
            />

            <Outlet />

            <Footer />
               <ScrollToTopButton />
               <MobileStickyFooter />
        </>
    );
}

export default MainLayout;
