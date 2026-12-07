import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Pages/MainLayout";
import Home from "./Pages/Home";
import DisclaimerPage from "./Pages/DisclaimerPage";
import TermsConditions from "./Pages/TermsConditions";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import ContactPage from "./Pages/ContactPage";
import BlogPage from "./Pages/BlogPage";
import BlogDetail from "./Pages/BlogDetail";
import AboutPage from "./Pages/AboutPage";
import GlobalScrollReveal from "./components/GlobalScrollReveal";
import ScrollToTop from "./components/ScrollToTop";


function App() {
    return (
        <BrowserRouter>
         {/* Automatically handles animations across pages */}
            <GlobalScrollReveal />
             <ScrollToTop />
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/disclaimer" element={<DisclaimerPage />} />
                    <Route path="/terms-and-conditions" element={<TermsConditions />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                   <Route path="/contact" element={<ContactPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/blog/:slug" element={<BlogDetail />} />
                    <Route path="/about" element={<AboutPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;