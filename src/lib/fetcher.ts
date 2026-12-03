const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const fetcher = async (url: string) => {
    const res = await fetch(`${API_URL}${url}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
    });

    if (!res.ok) {
        const errorData = await res.json();
        const error = new Error(errorData.message || "Something went wrong");
        // @ts-ignore
        error.status = res.status;
        throw error;
    }
    return res.json();
};