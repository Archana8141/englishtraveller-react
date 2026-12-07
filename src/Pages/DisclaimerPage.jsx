
import React from "react";
import "./DisclaimerPage.css";

const DisclaimerPage = () => {
    return (
        <div className="disclaimer-page">

            {/* Banner */}
            <section className="disclaimer-banner">
                <h1>Disclaimer</h1>
            </section>

            {/* Content */}
            <section className="disclaimer-content">
                <div className="disclaimer-container">

                    <p>
                        English Traveler is a page that shares travel info. It
                        covers almost all topics, such as airlines and flights,
                        different places to visit, and general advice for
                        travelers.
                    </p>

                    <p>
                        We do not deal with any official pages that direct you
                        to airlines, airports, hotels, or any other travel
                        businesses. We only name a company if the text itself
                        says it.
                    </p>

                    <p>
                        Most of our content is meant for general use. This can
                        change fast. We regularly update our content and do not
                        alert the readers right away. We only share accurate
                        information. However, we cannot make a promise that
                        all the information we have written is definitely
                        correct.
                    </p>

                    <p>
                        Before you plan your trip or buy the tickets, please
                        double-check key items. Look at the costs, departure
                        times, ticket terms, visa requirements, and any travel
                        limits. Confirm these items with the official sources
                        linked to them.
                    </p>

                </div>
            </section>

        </div>
    );
};

export default DisclaimerPage;
