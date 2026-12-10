
"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMealReviews } from "@/hooks/meals";

export function MealReviews({ mealId }: { mealId: string }) {
    const { reviews, isLoading, meta } = useMealReviews(mealId);

    const averageRating =
        reviews.length > 0
            ? reviews.reduce((total, review) => total + review.rating, 0) /
            reviews.length
            : 0;

    const formattedRating = averageRating.toFixed(1);

    if (isLoading) {
        return (
            <div className="mt-12 bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 lg:p-12 border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="h-40 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-xl" />
            </div>
        );
    }

    return (
        <div className="mt-12 bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 lg:p-12 border border-gray-100 dark:border-gray-800 shadow-sm">

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-black text-gray-950 dark:text-white">
                        Customer Reviews
                    </h2>

                    <div className="flex items-center gap-2 mt-2">
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`w-5 h-5 ${star <= Math.round(averageRating)
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                                        }`}
                                />
                            ))}
                        </div>

                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                            {formattedRating} out of 5
                        </span>

                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            ({meta?.total || 0} Reviews)
                        </span>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="rounded-full font-bold border-gray-200 dark:border-gray-700"
                >
                    Write a Review
                </Button>
            </div>

            <div className="space-y-6">
                {reviews.length === 0 ? (
                    <p className="text-gray-500 text-center py-6">
                        No reviews yet.
                    </p>
                ) : (
                    reviews.map((review) => (
                        <div
                            key={review.id}
                            className="bg-[#FDFBF7] dark:bg-white/5 p-5 sm:p-6 rounded-2xl border border-gray-100 dark:border-gray-800"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 bg-orange-200 text-orange-700">
                                        {review.user.name.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                                            {review.user.name}
                                        </h4>

                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {new Date(review.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-4 h-4 ${star <= review.rating
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                {review.comment}
                            </p>
                        </div>
                    ))
                )}
            </div>

            {reviews.length > 0 && (
                <div className="mt-8 text-center">
                    <Button
                        variant="outline"
                        className="rounded-full font-bold px-8 border-gray-200 dark:border-gray-700"
                    >
                        Load More Reviews
                    </Button>
                </div>
            )}

        </div>
    );
}
