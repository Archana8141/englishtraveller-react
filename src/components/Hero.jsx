import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";

/* ---------- Icons ---------- */
const Svg = ({ size = 22, children }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const PlaneIcon = () => (
    <Svg size={26}>
        <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </Svg>
);

const UserIcon = () => (
    <Svg size={26}>
        <circle cx="12" cy="7.5" r="4" />
        <path d="M5 21v-.5A5.500 5.500 0 0 1 10.500 15h3a5.500 5.500 0 0 1 5.500 5.500V21z" />
    </Svg>
);

const CalendarIcon = () => (
    <Svg size={25}>
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M8 2v4M16 2v4M3 9.500h18" />
        <g fill="currentColor" stroke="none">
            <circle cx="8" cy="13" r="0.900" />
            <circle cx="12" cy="13" r="0.900" />
            <circle cx="16" cy="13" r="0.900" />
            <circle cx="8" cy="17" r="0.900" />
            <circle cx="12" cy="17" r="0.900" />
            <circle cx="16" cy="17" r="0.900" />
        </g>
    </Svg>
);

const SearchIcon = () => (
    <Svg size={26}>
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.300-4.300" />
    </Svg>
);

/* ---------- Date field: shows "dd-mm-yyyy", opens the native picker on click ---------- */
const formatDate = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
};

const DateField = ({ id, value, onChange, min, disabled }) => {
    const ref = useRef(null);
    const [type, setType] = useState("text");

    useEffect(() => {
        if (type === "date" && ref.current) {
            ref.current.focus();
            try {
                ref.current.showPicker();
            } catch (e) {
                /* showPicker not supported: the native input still works */
            }
        }
    }, [type]);

    return (
        <div className={`hero-field hero-field--box${disabled ? " is-disabled" : ""}`}>
            <input
                ref={ref}
                id={id}
                type={type}
                placeholder="dd-mm-yyyy"
                value={type === "text" ? formatDate(value) : value}
                min={min}
                disabled={disabled}
                readOnly={type === "text"}
                onClick={() => type === "text" && setType("date")}
                onFocus={() => type === "text" && setType("date")}
                onBlur={() => setType("text")}
                onChange={(e) => onChange(e.target.value)}
                aria-label={id === "hero-depart" ? "Departure date" : "Return date"}
            />
            <span className="hero-field__icon hero-field__icon--top">
                <CalendarIcon />
            </span>
        </div>
    );
};

/* ---------- Component ---------- */
const Hero = ({
    bgImage = "/images/banner.webp",
    title = "Make Your Flight Booking Easy",
    text = "Fly with Confidence, soar beyond expectations. Your trusted path to every destination.",
    onSearch,
}) => {
    const [tripType, setTripType] = useState("return");
    const [form, setForm] = useState({
        from: "",
        to: "",
        passengers: "",
        depart: "",
        returnDate: "",
    });

    const set = (key) => (e) =>
        setForm((prev) => ({ ...prev, [key]: e.target.value }));
    const setValue = (key) => (value) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            tripType,
            ...form,
            returnDate: tripType === "return" ? form.returnDate : "",
        };
        if (onSearch) onSearch(payload);
    };

    return (
        <section className="hero-section">
           <div
    className="hero-bg"
    style={{ backgroundImage: 'url("/images/banner.webp")' }}
/>
            <div className="hero-overlay" />

            <div className="hero-container">
                <div className="hero-copy">
                    <h1>{title}</h1>
                    <p>{text}</p>
                </div>

                <form className="hero-card" onSubmit={handleSubmit}>
                    {/* Trip type toggle */}
                    <div className="hero-toggle" role="tablist" aria-label="Trip type">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={tripType === "return"}
                            className={tripType === "return" ? "active" : ""}
                            onClick={() => setTripType("return")}
                        >
                            Return
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={tripType === "oneway"}
                            className={tripType === "oneway" ? "active" : ""}
                            onClick={() => setTripType("oneway")}
                        >
                            One-way
                        </button>
                    </div>

                    {/* From */}
                    <div className="hero-field hero-field--line hero-field--first">
                        <input
                            type="text"
                            placeholder="Enter city or airport"
                            aria-label="Departure city or airport"
                            value={form.from}
                            onChange={set("from")}
                            autoComplete="off"
                        />
                        <span className="hero-field__icon">
                            <PlaneIcon />
                        </span>
                    </div>

                    {/* To */}
                    <div className="hero-field hero-field--line">
                        <input
                            type="text"
                            placeholder="Enter destination"
                            aria-label="Destination"
                            value={form.to}
                            onChange={set("to")}
                            autoComplete="off"
                        />
                        <span className="hero-field__icon">
                            <PlaneIcon />
                        </span>
                    </div>

                    {/* Passengers */}
                    <div className="hero-field hero-field--box hero-field--passenger">
                        <input
                            type="number"
                            min="1"
                            max="9"
                            placeholder="Passenger"
                            aria-label="Number of passengers"
                            value={form.passengers}
                            onChange={set("passengers")}
                        />
                        <span className="hero-field__icon">
                            <UserIcon />
                        </span>
                    </div>

                    {/* Dates */}
                    <div className="hero-dates">
                        <DateField
                            id="hero-depart"
                            value={form.depart}
                            onChange={setValue("depart")}
                        />
                        <DateField
                            id="hero-return"
                            value={form.returnDate}
                            min={form.depart}
                            disabled={tripType === "oneway"}
                            onChange={setValue("returnDate")}
                        />
                    </div>

                    <button type="submit" className="hero-search-btn">
                        Search Now
                        <SearchIcon />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Hero;