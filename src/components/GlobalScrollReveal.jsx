
import { useEffect } from "react";

const GlobalScrollReveal = () => {
    useEffect(() => {
        const root = document.getElementById("root");
        if (!root) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("et-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px",
            }
        );

        const initialize = () => {
            const elements = root.querySelectorAll("[data-reveal]");

            elements.forEach((element) => {
                if (element.dataset.revealInitialized === "true") return;

                element.dataset.revealInitialized = "true";
                observer.observe(element);
            });
        };

        initialize();

        const mutationObserver = new MutationObserver(initialize);

        mutationObserver.observe(root, {
            childList: true,
            subtree: true,
        });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return null;
};

export default GlobalScrollReveal;
