"use client";

import { useState } from "react";
import { Star, Loader2, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
    useCreateReview,
    useUpdateReview,
    useDeleteReview,
} from "@/hooks/reviews";
import { Review } from "@/types/review";

interface OrderItemReviewProps {
    mealId: string;
    mealName: string;
    orderId: string;
    existingReview?: Review | null;
    onMutate?: () => void;
}

export function OrderItemReview({
    mealId,
    mealName,
    orderId,
    existingReview,
    onMutate,
}: OrderItemReviewProps) {
    if (existingReview) {
        return (
            <ExistingReview review={existingReview} onMutate={onMutate} />
        );
    }

    return (
        <NewReview
            mealId={mealId}
            mealName={mealName}
            orderId={orderId}
            onMutate={onMutate}
        />
    );
}

function NewReview({
    mealId,
    mealName,
    orderId,
    onMutate,
}: {
    mealId: string;
    mealName: string;
    orderId: string;
    onMutate?: () => void;
}) {
    const { createReview, isCreating } = useCreateReview(mealId);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await createReview({
                orderId,
                rating,
                comment: comment.trim(),
            });

            if (res?.success) {
                toast.success("Review submitted!");
                setComment("");
                setRating(5);
                onMutate?.();
            }
        } catch (err: any) {
            toast.error(err.message || "Failed to submit review");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 space-y-3"
        >
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Review {mealName}
            </p>

            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                    <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`Rate ${n}`}
                    >
                        <Star
                            className={`w-5 h-5 ${n <= rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300 dark:text-gray-600"
                                }`}
                        />
                    </button>
                ))}
            </div>

            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience..."
                rows={2}
                className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 resize-none"
            />

            <Button
                type="submit"
                disabled={isCreating}
                size="sm"
                className="rounded-full bg-orange-500 hover:bg-orange-600 text-white"
            >
                {isCreating ? (
                    <span className="flex items-center gap-2">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Submitting...
                    </span>
                ) : (
                    "Submit Review"
                )}
            </Button>
        </form>
    );
}

function ExistingReview({
    review,
    onMutate,
}: {
    review: Review;
    onMutate?: () => void;
}) {
    const { updateReview, isUpdating } = useUpdateReview(review.id);
    const { deleteReview, isDeleting } = useDeleteReview(review.id);

    const [editing, setEditing] = useState(false);
    const [rating, setRating] = useState(review.rating);
    const [comment, setComment] = useState(review.comment);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await updateReview({ rating, comment: comment.trim() });
            toast.success("Review updated");
            setEditing(false);
            onMutate?.();
        } catch (err: any) {
            toast.error(err.message || "Failed to update review");
        }
    };

    const handleDelete = async () => {
        try {
            await deleteReview();
            toast.success("Review deleted");
            onMutate?.();
        } catch (err: any) {
            toast.error(err.message || "Failed to delete review");
        }
    };

    return (
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                Your Review
            </p>

            {editing ? (
                <form onSubmit={handleUpdate} className="space-y-3">
                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <button
                                key={n}
                                type="button"
                                onClick={() => setRating(n)}
                                aria-label={`Rate ${n}`}
                            >
                                <Star
                                    className={`w-5 h-5 ${n <= rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300 dark:text-gray-600"
                                        }`}
                                />
                            </button>
                        ))}
                    </div>

                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={2}
                        className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 resize-none"
                    />

                    <div className="flex gap-2">
                        <Button
                            type="submit"
                            disabled={isUpdating}
                            size="sm"
                            className="rounded-full bg-orange-500 hover:bg-orange-600 text-white"
                        >
                            {isUpdating ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    Saving...
                                </span>
                            ) : (
                                "Save"
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setEditing(false)}
                            className="rounded-full"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            ) : (
                <>
                    <div className="flex items-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                                key={n}
                                className={`w-4 h-4 ${n <= review.rating
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-300 dark:text-gray-600"
                                    }`}
                            />
                        ))}
                    </div>
                    {review.comment && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                            {review.comment}
                        </p>
                    )}
                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setEditing(true)}
                            className="rounded-full"
                        >
                            <Pencil className="w-3.5 h-3.5 mr-1.5" />
                            Edit
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="rounded-full text-red-500 border-red-200 hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10"
                        >
                            {isDeleting ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    Deleting...
                                </span>
                            ) : (
                                <>
                                    <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                                    Delete
                                </>
                            )}
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}