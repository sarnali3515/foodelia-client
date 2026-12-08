
"use client";

import { useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

// Dummy Data for Reviews
const reviews = [
    {
        id: 1,
        name: "Sarah Ahmed",
        role: "Food Enthusiast",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
        content: "FoodHub is my go-to app for late-night cravings. The delivery is always on time, and the food is still hot! Absolutely love the variety.",
        rating: 5,
    },
    {
        id: 2,
        name: "Rahat Khan",
        role: "Regular Customer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
        content: "The UI is so clean and easy to use. I can find my favorite biryani place in seconds. Plus, the regular discounts are a huge bonus.",
        rating: 5,
    },
    {
        id: 3,
        name: "Nusrat Jahan",
        role: "Working Professional",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
        content: "Ordering lunch at the office has never been easier. The tracking feature is spot on. Highly recommend FoodHub to everyone!",
        rating: 4,
    },
    {
        id: 4,
        name: "Tanvir Hasan",
        role: "Student",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
        content: "Great prices and amazing food. The app is super fast, and I love how they feature local restaurants. Best food app out there.",
        rating: 5,
    },
    {
        id: 5,
        name: "Ayesha Siddiqua",
        role: "Home Chef",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
        content: "Customer service is top-notch. Had a minor issue with my order once, and they resolved it within minutes. Very reliable.",
        rating: 5,
    },
];

export function Testimonials() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (!scrollContainerRef.current) return;

        const container = scrollContainerRef.current;
        const scrollAmount = container.clientWidth * 0.85;

        container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <section className="py-20 sm:py-28 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">

            {/* Section Header */}
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center max-w-2xl mb-12 sm:mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                        What they say
                    </span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                    Loved by Thousands
                </h2>

                <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm sm:text-lg font-medium">
                    Don't just take our word for it. Here's what our customers have to say about their FoodHub experience.
                </p>
            </div>

            {/* Reviews Carousel */}
            <div className="relative group">

                {/* Left Navigation */}
                <button
                    type="button"
                    onClick={() => scroll("left")}
                    aria-label="Scroll reviews left"
                    className="sm:hidden absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-orange-500 hover:text-orange-600 active:scale-90 transition-all duration-300"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>

                {/* Right Navigation */}
                <button
                    type="button"
                    onClick={() => scroll("right")}
                    aria-label="Scroll reviews right"
                    className="sm:hidden absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-orange-500 hover:text-orange-600 active:scale-90 transition-all duration-300"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>

                {/* Gradient Masks */}
                <div className="hidden sm:block absolute top-0 bottom-0 left-0 w-24 lg:w-48 bg-linear-to-r from-white dark:from-gray-950 to-transparent z-10 pointer-events-none" />
                <div className="hidden sm:block absolute top-0 bottom-0 right-0 w-24 lg:w-48 bg-linear-to-l from-white dark:from-gray-950 to-transparent z-10 pointer-events-none" />

                {/* Reviews Track */}
                <div
                    ref={scrollContainerRef}
                    className="flex overflow-x-auto sm:overflow-visible gap-5 sm:gap-6 px-12 sm:px-0 py-4 snap-x snap-mandatory scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden sm:animate-marquee sm:whitespace-nowrap"
                >
                    {[...reviews, ...reviews].map((review, index) => (
                        <div
                            key={`${review.id}-${index}`}
                            className="w-70 min-[380px]:w-75 sm:w-100 shrink-0 snap-center sm:snap-none bg-[#FDFBF7] dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 whitespace-normal"
                        >

                            {/* Quote Icon and Rating */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-orange-100 dark:bg-orange-500/20 text-orange-500 p-3 rounded-2xl">
                                    <Quote className="w-6 h-6 fill-orange-500" />
                                </div>

                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-8 italic font-medium">
                                "{review.content}"
                            </p>

                            {/* User Info */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-gray-800 shadow-sm shrink-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-950 dark:text-white">
                                        {review.name}
                                    </h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                        {review.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
