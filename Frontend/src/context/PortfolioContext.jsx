import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext();

export const usePortfolio = () => {
    return useContext(PortfolioContext);
};

export const PortfolioProvider = ({ children }) => {
    const [portfolioData, setPortfolioData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchPortfolioData = async () => {
        try {
            // Using VITE_API_URL or fallback to localhost for safety, though VITE_API_URL should be set
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

            // Fetch Text Data First (Critical)
            let combinedData = {};
            try {
                const textRes = await fetch(`${apiUrl}/api/portfolio`);
                const contentType = textRes.headers.get("content-type");
                if (textRes.ok && contentType && contentType.includes("application/json")) {
                    combinedData = await textRes.json();
                } else {
                    const errorText = await textRes.text();
                    console.error(`Text data fetch failed: ${textRes.status}. Body: ${errorText.substring(0, 100)}`);
                }
            } catch (err) {
                console.error("Text fetch network error", err);
            }

            // Fetch Images Separately (Non-Critical, Heavy)
            try {
                const imgRes = await fetch(`${apiUrl}/api/portfolio/images`);
                const contentType = imgRes.headers.get("content-type");
                if (imgRes.ok && contentType && contentType.includes("application/json")) {
                    const imgData = await imgRes.json();
                    combinedData = {
                        ...combinedData,
                        profileImage: imgData.profileImage || combinedData.profileImage,
                        heroImage: imgData.heroImage || combinedData.heroImage
                    };
                } else {
                    console.warn(`Images fetch failed or not JSON: ${imgRes.status}`);
                }
            } catch (err) {
                console.warn("Image fetch network error", err);
            }

            setPortfolioData(combinedData);
        } catch (error) {
            console.error("Global fetch error", error);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchPortfolioData();
    }, []);

    const value = {
        portfolioData,
        loading,
        refetch: fetchPortfolioData
    };

    return (
        <PortfolioContext.Provider value={value}>
            {children}
        </PortfolioContext.Provider>
    );
};
