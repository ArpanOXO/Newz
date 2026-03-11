import React, { useState, useEffect, useCallback } from "react";
import api from "../../api/api";
import type { newsArticle } from "../../types/interface";

const Home: React.FC = () => {
    const apiKey = "3ffde59cdb68434fac1feab46020e0bc";
    const [articles, setArticles] = useState<newsArticle[]>([]);
    const [heroArticles, setHeroArticles] = useState<newsArticle[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get(
                    `top-headlines?country=us&category=business&apiKey=${apiKey}`
                );
                setArticles(res.data.articles);
                setHeroArticles(res.data.articles.slice(0, 3));
            } catch (err) {
                console.error("Error:", err);
            }
        };

        if (apiKey) {
            fetchData();
        }
    }, [apiKey]);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % heroArticles.length);
    }, [heroArticles.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) =>
            prev === 0 ? heroArticles.length - 1 : prev - 1
        );
    };

    useEffect(() => {
        if (heroArticles.length === 0) return;
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, [heroArticles.length, nextSlide]);

    return (
        <div className="max-w-7xl mx-auto p-6">
            {/* Hero Carousel */}
            <div className="mb-10 relative h-[400px] rounded-lg overflow-hidden">
                {heroArticles.map((article, index) => (
                    <div
                        key={index}
                        className="absolute inset-0 transition-opacity duration-700"
                        style={{ opacity: index === currentSlide ? 1 : 0, zIndex: index === currentSlide ? 1 : 0 }}
                    >
                        <img
                            src={article.urlToImage || "https://via.placeholder.com/1200"}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 bg-black/60 text-white p-6 w-full">
                            <h2 className="text-2xl font-bold">{article.title}</h2>
                            <p className="text-sm mt-2">{article.description}</p>
                        </div>
                    </div>
                ))}

                {/* Navigation Buttons */}
                {heroArticles.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white rounded-full w-9 h-9 flex items-center justify-center hover:bg-black/70"
                        >
                            ‹
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white rounded-full w-9 h-9 flex items-center justify-center hover:bg-black/70"
                        >
                            ›
                        </button>

                        {/* Dots */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                            {heroArticles.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentSlide(i)}
                                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                                        i === currentSlide ? "bg-white" : "bg-white/50"
                                    }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            <h2 className="text-3xl font-bold mb-8 text-center">
                Top Breaking News
            </h2>

            {/* News Grid */}
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300"
                    >
                        <img
                            src={article.urlToImage || "https://via.placeholder.com/400"}
                            alt={article.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                                {article.title}
                            </h3>
                            <p className="text-gray-600 text-sm line-clamp-3">
                                {article.description}
                            </p>
                            <a
                                href={article.url}
                                target="_blank"
                                className="inline-block mt-4 text-blue-600 font-medium hover:underline"
                            >
                                Read More →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
