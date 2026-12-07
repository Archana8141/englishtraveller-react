import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

/* ---------- Icons ---------- */
const Icon = ({ children, size = 16, fill = "none" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const ArrowIcon = () => (
    <Icon size={18}>
        <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
);

const PhoneIcon = () => (
    <Icon>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        <path d="M14.5 2.5a7 7 0 0 1 7 7M14.5 6.5a3 3 0 0 1 3 3" />
    </Icon>
);

const MailIcon = () => (
    <Icon>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-10 6L2 7" />
    </Icon>
);

const PinIcon = () => (
    <Icon>
        <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
        <circle cx="12" cy="10" r="2.5" />
    </Icon>
);

const FacebookIcon = () => (
    <Icon size={13} fill="currentColor">
        <path stroke="none" d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.700 2.200 15.700 2 14.600 2 12.200 2 10.600 3.400 10.600 6.100v2.400H8v3.300h2.600V22H14v-10.200h2.600l.4-3.300H14z" />
    </Icon>
);

const InstagramIcon = () => (
    <Icon size={13}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.500" cy="6.500" r="0.800" fill="currentColor" />
    </Icon>
);

const TwitterIcon = () => (
    <Icon size={13} fill="currentColor">
        <path stroke="none" d="M22 5.900c-.700.300-1.500.500-2.300.600.800-.500 1.500-1.300 1.800-2.200-.800.500-1.700.800-2.600 1a4.100 4.100 0 0 0-7 3.700A11.600 11.600 0 0 1 3.400 4.700a4.100 4.100 0 0 0 1.300 5.500c-.700 0-1.300-.200-1.900-.500 0 2 1.400 3.700 3.300 4.100-.600.200-1.200.200-1.800.100.500 1.600 2 2.800 3.800 2.800A8.300 8.300 0 0 1 2 18.400 11.600 11.600 0 0 0 8.300 20.200c7.500 0 11.700-6.300 11.700-11.700v-.5c.800-.600 1.500-1.300 2-2.100z" />
    </Icon>
);

const LinkedinIcon = () => (
    <Icon size={13} fill="currentColor">
        <path stroke="none" d="M4.200 8.800h3.500V20H4.200V8.800zM6 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 8.800h3.300v1.500h.1c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.200 2.400 4.200 5.400V20h-3.500v-5.500c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900V20H10V8.800z" />
    </Icon>
);

/* ---------- Default content (edit as needed) ---------- */
const defaultReachOut = [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
];

const defaultTours = [
    { label: "Maldives Tour", href: "/maldives-tour" },
    { label: "Bali, Indonesia Tour", href: "/bali-indonesia-tour" },
    { label: "Thailand Tour", href: "/thailand-tour" },
    { label: "Philippines Tour", href: "/philippines-tour" },
    { label: "Hawaii, USA Tour", href: "/hawaii-usa-tour" },
    { label: "Switzerland Tour", href: "/switzerland-tour" },
];

const socials = [
    { label: "Facebook", href: "#", Icon: FacebookIcon },
    { label: "Instagram", href: "#", Icon: InstagramIcon },
    { label: "Twitter", href: "#", Icon: TwitterIcon },
    { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
];

const Footer = ({
    reachOut = defaultReachOut,
    tours = defaultTours,
    phone = "+1-844-426-3868",
    email = "info@englishtraveller.us",
    address = "123 Street, New York, USA",
    onSubscribe,
}) => {
    const [subscriberEmail, setSubscriberEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = subscriberEmail.trim();
        if (!value) return;
        if (onSubscribe) onSubscribe(value);
        setSubscriberEmail("");
    };

    return (
        <footer className="site-footer">
            <div className="site-footer__container">
                {/* CTA card */}
                <section className="footer-cta">
                    <h2 className="footer-cta__title">
                        Want to Get in Touch with Our Team?
                    </h2>
                    <p className="footer-cta__text">
                        Get the best deals on flights to San Francisco, Ohio,
                        and other famous destinations of the US.
                    </p>

                    <form className="footer-cta__form" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Enter your email ID"
                            aria-label="Email address"
                            value={subscriberEmail}
                            onChange={(e) => setSubscriberEmail(e.target.value)}
                            required
                        />
                        <button type="submit" aria-label="Subscribe">
                            <ArrowIcon />
                        </button>
                    </form>
                </section>

                {/* Columns */}
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="/" aria-label="English Traveller home">
                            <img
                                src="/images/logo.png"
                                alt="English Traveller Logo"
                            />
                        </a>
                        <p>
                            English Traveller is the airline-based website that
                            is designed to fulfill your affordable flight deals
                            worldwide. Through this website, you will get the
                            best flight deals.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h3>Reach Out</h3>
                        <ul>
                           {reachOut.map((item) => (
    <li key={item.href}>
        <Link to={item.href}>{item.label}</Link>
    </li>
))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>International Tours</h3>
                        <ul>
                            {tours.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Contact Us</h3>
                        <ul className="footer-contact">
                            <li>
                                <PhoneIcon />
                                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                                    {phone}
                                </a>
                            </li>
                            <li>
                                <MailIcon />
                                <a href={`mailto:${email}`}>{email}</a>
                            </li>
                            <li>
                                <PinIcon />
                                <span>{address}</span>
                            </li>
                        </ul>

                        <div className="footer-social">
                            {socials.map(({ label, href, Icon: SocialIcon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <SocialIcon />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="footer-bottom">
                    <p>
                        &copy; {new Date().getFullYear()} English Traveller. All
                        rights reserved.
                    </p>
                    <ul>
                        <li><a href="/privacy-policy">Privacy Policy</a></li>
                        <li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
                        <li><a href="/disclaimer">Disclaimer</a></li>
                    </ul>
                </div>
            </div>


            
        </footer>
    );
};

export default Footer;