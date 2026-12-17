import useSWRMutation from "swr/mutation";
import { CreateReviewInput, ReviewResponse } from "@/types/review";

const createReviewFetcher = async (
    url: string,
    { arg }: { arg: CreateReviewInput }
): Promise<ReviewResponse> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create review");
    }

    return data;
};

export const useCreateReview = (mealId: string) => {
    const { trigger, isMutating, error } = useSWRMutation(
        `/meals/${mealId}/reviews`,
        createReviewFetcher
    );

    return {
        createReview: trigger,
        isCreating: isMutating,
        createError: error,
    };
};