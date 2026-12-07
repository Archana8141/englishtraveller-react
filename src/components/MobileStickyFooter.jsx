
import React from "react";
import "./MobileStickyFooter.css";

const MobileStickyFooter = () => {
    return (
        <div className="mobile-sticky-footer">
            <a href="tel:+18444263868" className="mobile-sticky-call">
                <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>

                <span>+1-844-426-3868</span>
            </a>
        </div>
    );
};

export default MobileStickyFooter;
