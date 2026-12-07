
import React, { useState } from "react";
import "./FAQSection.css";

const faqs = [
    {
        id: 1,
        question: "What kinds of trips can you actually book?",
        answer:
            "You can book domestic and international flights to a wide range of destinations. Explore available airlines, routes, and flight options to find the trip that suits your plans.",
    },
    {
        id: 2,
        question: "What's included in the fare I see?",
        answer:
            "The price shown includes base fare and taxes. Optional extras like checked bags or seat selection are shown separately before you pay.",
    },
    {
        id: 3,
        question: "Can I change my dates after booking?",
        answer:
            "Yes, date changes may be possible depending on the airline's fare rules. Change fees and any fare difference may apply. Please check your ticket conditions before making a change.",
    },
    {
        id: 4,
        question: "Do you offer group or family discounts?",
        answer:
            "Group and family fares may be available on selected routes and airlines. Contact our support team with your travel details to check the available options.",
    },
    {
        id: 5,
        question: "How do I book?",
        answer:
            "Choose your departure city, destination, travel dates, and number of passengers. Compare the available flights, select your preferred option, and follow the booking steps to complete your reservation.",
    },
];

function FAQSection() {
    // The second FAQ starts open to match the reference screenshot.
    const [openFaqs, setOpenFaqs] = useState([2]);

    const toggleFaq = (id) => {
        setOpenFaqs((previous) =>
            previous.includes(id)
                ? previous.filter((faqId) => faqId !== id)
                : [...previous, id]
        );
    };

    return (
        <>
            <section className="faq-section">
                <div className="faq-container">

                    {/* FAQ content */}
                    <div className="faq-content">
                        <h2>Frequently Asked Questions:</h2>

                        <p className="faq-intro">
                            Get your budget-friendly flights all over the US.
                            Know about the different places and
                            {/* <br className="faq-desktop-break" /> */}
                            the best possible way to book your cheap flights.
                        </p>

                        <div className="faq-list">
                            {faqs.map((faq) => {
                                const isOpen = openFaqs.includes(faq.id);

                                return (
                                    <div
                                        className={`faq-item ${isOpen ? "active" : ""}`}
                                        key={faq.id}
                                    >
                                        <button
                                            type="button"
                                            className="faq-question"
                                            onClick={() => toggleFaq(faq.id)}
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-${faq.id}`}
                                        >
                                            <span>{faq.question}</span>

                                            <span className="faq-chevron">
                                                {isOpen ? "⌃" : "⌄"}
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div
                                                className="faq-answer"
                                                id={`faq-answer-${faq.id}`}
                                            >
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Decorative question mark */}
                    <div className="faq-illustration" aria-hidden="true">
                      <img
    src="/images/faq-decorative.png"
    alt="Frequently asked questions"
    className="faq-question-image"
/>
                    </div>

                </div>
            </section>

            {/* Disclaimer */}
            <div className="faq-disclaimer">
                <p>
                    <strong>Disclaimer:</strong> englishtraveller.us is an
                    independent platform that helps the user to get
                    budget-friendly ticket prices on all the main airlines.
                    We aim to save the money of our users on their
                    international flight tickets. Also, we are not responsible
                    for any losses or damages, including, without limitation,
                    indirect loss or damage due to data or profits arising
                    from, or in connection with the use of our website. With
                    the help of our website, you can link to other websites
                    that are not under the control of the English Traveller.
                    The nature, content, and the availability of those sites
                    are beyond our control. For any queries, call us at{" "}
                    <a href="tel:+18444265868">+1-844-426-5868</a> and you
                    will get the best assistance available.
                </p>
            </div>
        </>
    );
}

export default FAQSection;
