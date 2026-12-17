import useSWRMutation from "swr/mutation";

const deleteReviewFetcher = async (url: string) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete review");
    }

    return data;
};

export const useDeleteReview = (reviewId: string) => {
    const { trigger, isMutating, error } = useSWRMutation(
        `/reviews/${reviewId}`,
        deleteReviewFetcher
    );

    return {
        deleteReview: trigger,
        isDeleting: isMutating,
        deleteError: error,
    };
};