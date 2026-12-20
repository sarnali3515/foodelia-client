"use client";

import { Star, SlidersHorizontal, Check } from "lucide-react";

interface MealsSidebarProps {
    minRating: number;
    setMinRating: (val: number) => void;
    maxPrice: number;
    setMaxPrice: (val: number) => void;
    clearFilters: () => void;
}

export function MealsSidebar({
    minRating,
    setMinRating,
    maxPrice,
    setMaxPrice,
    clearFilters,
}: MealsSidebarProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm sticky top-24">

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-black text-gray-950 dark:text-white flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-orange-500" />
                    Filters
                </h3>
                <button
                    onClick={clearFilters}
                    className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors"
                >
                    Clear All
                </button>
            </div>

            <div className="space-y-8">

                <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Minimum Rating</h4>
                    <div className="space-y-2">
                        {[0, 4.5, 4.0, 3.5].map((rating) => (
                            <label
                                key={rating}
                                className={`flex items-center gap-3 cursor-pointer p-2 rounded-xl transition-colors ${minRating === rating
                                    ? "bg-orange-50 dark:bg-orange-500/10"
                                    : "hover:bg-gray-50 dark:hover:bg-white/5"
                                    }`}
                            >
                                <div
                                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${minRating === rating
                                        ? "border-orange-500 bg-orange-500"
                                        : "border-gray-300 dark:border-gray-600"
                                        }`}
                                >
                                    {minRating === rating && (
                                        <Check className="w-3.5 h-3.5 text-white" />
                                    )}
                                </div>

                                <input
                                    type="radio"
                                    name="rating"
                                    className="hidden"
                                    checked={minRating === rating}
                                    onChange={() => setMinRating(rating)}
                                />

                                <div className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    {rating === 0 ? (
                                        "All Ratings"
                                    ) : (
                                        <>
                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            {rating} & above
                                        </>
                                    )}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Max Price</h4>
                    <div className="px-2">
                        <input
                            type="range"
                            min="100"
                            max="1500"
                            step="50"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
                        />
                        <div className="flex justify-between items-center mt-3 text-xs font-bold text-gray-500 dark:text-gray-400">
                            <span>৳100</span>
                            <span className="text-orange-500 text-sm bg-orange-50 dark:bg-orange-500/10 px-2 py-1 rounded-md">
                                Up to ৳{maxPrice}
                            </span>
                            <span>৳1500</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}