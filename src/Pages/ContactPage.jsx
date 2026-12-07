
import React from "react";
import { Link } from "react-router-dom";
import "./ContactPage.css";

const ContactPage = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Your message has been submitted!");
    };

    return (
        <div className="contact-page">

            {/* =====================================
                SECTION 1: CONTACT BANNER
            ====================================== */}

            <section className="contact-banner">
                <div className="contact-banner-content">

                    <h1>
                        Contact <span>Us</span>
                    </h1>

                    <p>
                        We welcome you warm-heartedly to the English Traveller. We are an independent
                        <br />
                        travel related information provider.
                    </p>

                    <div className="contact-breadcrumb">
                        <Link to="/">Home</Link>
                        <span>&gt;</span>
                        <span>contact Us</span>
                    </div>

                </div>
            </section>


            {/* =====================================
                SECTION 2: CONTACT FORM
            ====================================== */}

            <section className="contact-section">

                <div className="contact-container">

                    {/* Left Image */}

                    <div className="contact-image-wrapper">

                        <img
                            src="/images/contact-form-img.png"
                            alt="View from airplane window"
                            className="contact-main-image"
                        />

                    </div>


                    {/* Right Contact Form */}

                    <div className="contact-form-wrapper">

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                autoComplete="name"
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email ID"
                                autoComplete="email"
                                required
                            />

                            <input
                                type="text"
                                name="project"
                                placeholder="Project Name"
                                required
                            />

                            <textarea
                                name="message"
                                placeholder="Message"
                                required
                            ></textarea>

                            <button type="submit">
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </section>


            {/* =====================================
                SECTION 3: CONTACT DETAILS AND MAP
            ====================================== */}

            <section className="contact-info-section">

                <div className="contact-info-container">

                    {/* LEFT SIDE */}

                    <div className="contact-info-left">

                        <h2>
                            For any Query, get in Touch with
                            <br />
                            us
                        </h2>


                        {/* Intro */}

                        <div className="contact-intro">

                            <h4>Get In Touch</h4>

                            <p>
                                You can contact us anytime regarding any airline-related issue
                                and the different travel inquiries. Our team is here to help
                                you out.
                                {" "}
                                <a href="tel:+18444263848">
                                    Call Now.
                                </a>
                            </p>

                        </div>


                        {/* Phone */}

                        <div className="contact-detail-item">

                            <div className="contact-detail-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.19 2.45.56 3.57a1 1 0 01-.25 1.02l-2.19 2.2z" />
                                </svg>
                            </div>

                            <div className="contact-detail-content">

                                <h3>Phone No.</h3>

                                <a href="tel:+18444263848">
                                    +1-844-426-3848
                                </a>

                            </div>

                        </div>


                        {/* Email */}

                        <div className="contact-detail-item">

                            <div className="contact-detail-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                            </div>

                            <div className="contact-detail-content">

                                <h3>E-mail</h3>

                                <a href="mailto:info@englishtraveller.us">
                                    info@englishtraveller.us
                                </a>

                            </div>

                        </div>


                        {/* Location */}

                        <div className="contact-detail-item">

                            <div className="contact-detail-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                                </svg>
                            </div>

                            <div className="contact-detail-content">

                                <h3>Location</h3>

                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=273+Park+St+New+York"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    273 Park St, NY
                                </a>

                            </div>

                        </div>


                        {/* Social Media */}

                        <div className="contact-social-links">

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <span className="social-facebook">f</span>
                            </a>

                            <a
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.6 22H2.45l7.25-8.3L1.8 2h6.4l4.43 6.75L18.9 2zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20z" />
                                </svg>
                            </a>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>

                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <span className="social-linkedin">in</span>
                            </a>

                        </div>

                    </div>


                    {/* RIGHT SIDE: GOOGLE MAP */}

                    <div className="contact-map-wrapper">

                        <div className="contact-map">

                            <iframe
                                title="English Traveller Location"
                                src="https://www.google.com/maps?q=273%20Park%20St%2C%20New%20York%2C%20NY&output=embed"
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default ContactPage;
