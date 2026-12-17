import useSWRMutation from "swr/mutation";
import { UpdateReviewInput, ReviewResponse } from "@/types/review";

const updateReviewFetcher = async (
    url: string,
    { arg }: { arg: UpdateReviewInput }
): Promise<ReviewResponse> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update review");
    }

    return data;
};

export const useUpdateReview = (reviewId: string) => {
    const { trigger, isMutating, error } = useSWRMutation(
        `/reviews/${reviewId}`,
        updateReviewFetcher
    );

    return {
        updateReview: trigger,
        isUpdating: isMutating,
        updateError: error,
    };
};