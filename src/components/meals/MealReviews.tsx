"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dummy Data 
const reviews = [
    {
        id: "1",
        user: "Niha",
        initial: "N",
        color: "bg-orange-200 text-orange-700",
        date: "2 days ago",
        rating: 5,
        comment: "The biryani was absolutely amazing! The meat was tender and the spices were perfectly balanced. Highly recommended!",
    },
    {
        id: "2",
        user: "Rahat",
        initial: "R",
        color: "bg-blue-200 text-blue-700",
        date: "1 week ago",
        rating: 4,
        comment: "Good food, but delivery took a little longer than expected. The borhani was excellent though.",
    },
];

export function MealReviews() {
    return (
        <div className="mt-12 bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 lg:p-12 border border-gray-100 dark:border-gray-800 shadow-sm">

            {/* Reviews Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-black text-gray-950 dark:text-white">Customer Reviews</h2>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className={`w-5 h-5 ${star <= 4 ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"}`} />
                            ))}
                        </div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">4.8 out of 5</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">(124 Reviews)</span>
                    </div>
                </div>

                <Button variant="outline" className="rounded-full font-bold border-gray-200 dark:border-gray-700">
                    Write a Review
                </Button>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
                {reviews.map((review) => (
                    <div key={review.id} className="bg-[#FDFBF7] dark:bg-white/5 p-5 sm:p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 ${review.color}`}>
                                    {review.initial}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">{review.user}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{review.date}</p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={`w-4 h-4 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"}`}
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                            {review.comment}
                        </p>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            <div className="mt-8 text-center">
                <Button variant="outline" className="rounded-full font-bold px-8 border-gray-200 dark:border-gray-700">
                    Load More Reviews
                </Button>
            </div>

        </div>
    );
}