
import React from "react";
import "./Testimonials.css";

const testimonials = [
    {
        id: 1,
        name: "Nick",
        image: "/images/nick.jpg",
        review:
            "I was fully impressed by the work of the team. They helped me a lot in getting the cheap flights and securing the best flight deals.",
        featured: true,
    },
    {
        id: 2,
        name: "Kylin",
        image: "/images/kylin.jpg",
        review:
            "The pricing of the flight for English Travellers is clear from the start. There are no surprise fees while checking out. Their service is more than excellent.",
    },
    {
        id: 3,
        name: "William",
        image: "/images/william.jpg",
        review:
            "This website is totally user-friendly. It makes my flight experience more efficient and simple. Their budget-friendly deals help me to make my whole journey hassle-free.",
    },
    {
        id: 4,
        name: "Jenny",
        image: "/images/jenny.jpg",
        review:
            "My experience of booking my flights from English Traveller is mind-blowing. The team is understanding, responsive, and delivers excellence in their work.",
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section">
            <div className="testimonials-container">

                {/* Left content */}
                <div className="testimonials-intro">
                    <span className="testimonials-label">Client says</span>

                    <h2>Our Client Saying!</h2>

                    <div className="testimonials-underline"></div>

                    <p className="testimonials-description">
                        Unlock the affordable flight rates to travel all over
                        the US. Learn about more places to discover.
                    </p>

                    <div className="testimonials-trust">
                        <h3>Trusted by 400K Customers</h3>

                        <div className="testimonials-rating">
                            <span className="rating-stars">★★★★★</span>
                            <span className="rating-text">4.8 (450 Reviews)</span>
                        </div>
                    </div>

                    {/* Curved arrow */}
                    <svg
                        className="testimonials-arrow"
                        viewBox="0 0 330 65"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path
                            d="M5 12 C95 57, 220 62, 305 3"
                            stroke="#303D31"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M291 2 L317 0 L305 23"
                            fill="#303D31"
                        />
                    </svg>
                </div>

                {/* Right testimonial cards */}
                <div className="testimonials-grid">
                    {testimonials.map((item) => (
                        <article
                            className={`testimonial-card ${
                                item.featured ? "featured-card" : ""
                            }`}
                            key={item.id}
                        >
                            <div className="testimonial-avatar">
                                <img
                                    src={item.image}
                                    alt={`${item.name} testimonial`}
                                    loading="lazy"
                                />
                            </div>

                            <div className="testimonial-details">
                                <h3>By {item.name}</h3>

                                <div
                                    className="testimonial-stars"
                                    aria-label="5 out of 5 stars"
                                >
                                    ★★★★★
                                </div>

                                <p>{item.review}</p>
                            </div>

                            {item.featured && (
                                <span className="testimonial-quote">“</span>
                            )}
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Testimonials;
