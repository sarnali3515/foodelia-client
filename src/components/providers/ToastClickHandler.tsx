"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export function ToastClickHandler() {
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const toastElement = target.closest("[data-sonner-toast]");
            if (toastElement) {

                const toastId = toastElement.getAttribute("data-toast-id");
                if (toastId) {
                    toast.dismiss(toastId);
                } else {
                    toast.dismiss();
                }
            }
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);

    return null;
}