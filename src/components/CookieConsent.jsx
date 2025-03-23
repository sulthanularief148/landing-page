import React, { useState } from "react";

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null; // Hide card when dismissed

    return (
        <div className="fixed bottom-4 right-4 bg-white p-4 shadow-lg rounded-lg w-80 border border-gray-300">
            <p className="text-gray-700 text-sm">
                This website uses cookies to enhance user
                experience and to analyze performance and traffic on our website. We also share information about your use of our site with our social media, advertising and analytics partners. More Info
            </p>
            <div className="flex justify-end flex-col gap-2 mt-3">
                <button
                    onClick={() => setIsVisible(false)}
                    className="bg-[var(--primary-color)] text-white px-3 py-1 rounded-md hover:opacity-80 transition"
                >
                    Accept All Cookies
                </button>
                <button
                    onClick={() => setIsVisible(false)}
                    className="border border-[var(--primary-color)] text-[var(--primary-color)] px-3 py-1 rounded-md hover:bg-[var(--primary-color)] hover:text-white transition"
                >
                    Reject Cookies
                </button>

            </div>
        </div>
    );
};

export default CookieConsent;
