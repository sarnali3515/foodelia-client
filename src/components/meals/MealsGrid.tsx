"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Star, Clock, Plus, Loader2, UtensilsCrossed, CookingPot } from "lucide-react";
import { Meal } from "@/types/meal";
import { useAddToCart } from "@/hooks/cart";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface MealsGridProps {
    meals: Meal[];
    isLoading: boolean;
}

export function MealsGrid({ meals, isLoading }: MealsGridProps) {
    const { addToCart, isAdding } = useAddToCart();
    const { user, role, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const [addingId, setAddingId] = useState<string | null>(null);

    const handleAddToCart = async (e: React.MouseEvent, meal: Meal) => {
        e.preventDefault();
        e.stopPropagation();

        // Not logged in → redirect to login
        if (!authLoading && !user) {
            toast.error("Please login as a customer to add items to your cart");
            router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
            return;
        }

        // Logged in but not a customer
        if (!authLoading && user && role !== "CUSTOMER") {
            toast.error("Please login as a customer to add items to your cart");
            return;
        }

        if (addingId) return;

        setAddingId(meal.id);

        try {
            await addToCart({ mealId: meal.id, quantity: 1 });
            toast.success(`${meal.name} added to cart!`);
        } catch (error: any) {
            toast.error(error.message || "Failed to add to cart");
        } finally {
            setAddingId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="h-87.5 bg-gray-100 dark:bg-gray-800 rounded-[2rem] animate-pulse"
                    />
                ))}
            </div>
        );
    }

    if (meals.length === 0) {
        return (
            <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 h-full flex flex-col items-center justify-center">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    No meals found!
                </h3>
                <p className="text-gray-500">
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {meals.map((meal) => {
                const isThisAdding = addingId === meal.id;

                return (
                    <Link
                        key={meal.id}
                        href={`/meals/${meal.id}`}
                        className="group relative bg-white dark:bg-gray-900 rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_-12px_rgba(249,115,22,0.2)] border border-gray-100 dark:border-gray-800 transition-all duration-500 hover:-translate-y-2 flex flex-col"
                    >
                        <div className="relative w-full h-50 rounded-[1.5rem] overflow-hidden mb-4 shrink-0">
                            {meal.image ? (
                                <Image
                                    src={meal.image}
                                    alt={meal.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-[#FFF1E5] via-[#FFE2C5] to-[#F8C99F] dark:from-[#35231B] dark:via-[#62402D] dark:to-[#241914]">
                                    <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-orange-400/20 blur-3xl" />
                                    <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-amber-500/20 blur-3xl" />

                                    <div className="relative w-28 h-28 rounded-full border border-orange-500/15 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-sm flex items-center justify-center shadow-lg">
                                        <CookingPot className="w-12 h-12 text-orange-500/70 dark:text-orange-300/70" />
                                    </div>

                                    <span className="absolute bottom-5 left-6 text-orange-900/10 dark:text-white/10 text-6xl font-black select-none">
                                        {meal.name?.charAt(0)?.toUpperCase() || "M"}
                                    </span>
                                </div>
                            )}

                            <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-md text-gray-900 dark:text-white text-xs font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm z-10">
                                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                {meal.rating && meal.rating > 0 ? (
                                    <>
                                        {meal.rating.toFixed(1)}
                                        {meal.reviewCount !== undefined && meal.reviewCount > 0 && (
                                            <span className="text-[10px] font-medium opacity-70">
                                                ({meal.reviewCount})
                                            </span>
                                        )}
                                    </>
                                ) : (
                                    <span className="text-[10px] font-medium opacity-70">
                                        (0)
                                    </span>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={(e) => handleAddToCart(e, meal)}
                                disabled={isThisAdding || isAdding}
                                aria-label={`Add ${meal.name} to cart`}
                                className="absolute bottom-3 right-3 w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:scale-110 active:scale-95 z-10 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isThisAdding ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Plus className="w-5 h-5" />
                                )}
                            </button>
                        </div>

                        <div className="px-2 pb-2 flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-1.5 gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="relative w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0 flex items-center justify-center">
                                        {meal.provider?.logo ? (
                                            <Image
                                                src={meal.provider.logo}
                                                alt={meal.provider?.restaurantName || "Restaurant"}
                                                fill
                                                sizes="28px"
                                                className="object-cover"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                    e.currentTarget.nextElementSibling?.classList.remove("hidden");
                                                }}
                                            />
                                        ) : null}

                                        <span
                                            className={`${meal.provider?.logo ? "hidden" : ""} text-orange-600 dark:text-orange-300 text-xs font-bold uppercase`}
                                        >
                                            {meal.provider?.restaurantName?.charAt(0) || "F"}
                                        </span>
                                    </div>

                                    <p className="text-xs font-bold text-orange-500 uppercase tracking-wide truncate">
                                        {meal.provider?.restaurantName || "Foodelia"}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400 font-medium bg-gray-50 dark:bg-white/5 px-2 py-1 rounded-md shrink-0">
                                    <Clock className="w-3 h-3" />
                                    {meal.time || "30-40 min"}
                                </div>
                            </div>

                            <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-orange-500 transition-colors">
                                {meal.name}
                            </h3>

                            <div className="mt-auto flex items-center justify-between">
                                <p className="text-xl font-black text-gray-900 dark:text-white">
                                    ৳{meal.price}
                                </p>
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}