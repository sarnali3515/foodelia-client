"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
    Star,
    Clock,
    Plus,
    Flame,
    ShoppingBag,
    Sparkles,
    ArrowUpRight,
    Loader2,
} from "lucide-react";
import { useMeals } from "@/hooks/meals";
import { useAddToCart } from "@/hooks/cart";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Meal } from "@/types/meal";

export function FeaturedMeals() {
    const { meals, isLoading } = useMeals();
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
            <section className="relative py-20 sm:py-24 2xl:py-32 bg-[#FDFBF7] dark:bg-gray-950">
                <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-20 mb-10 sm:mb-14">
                    <div className="space-y-3">
                        <Skeleton className="h-8 w-40 bg-gray-200 dark:bg-gray-800" />
                        <Skeleton className="h-12 w-80 bg-gray-200 dark:bg-gray-800" />
                        <Skeleton className="h-5 w-64 bg-gray-200 dark:bg-gray-800" />
                    </div>
                </div>
                <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(7)].map((_, i) => (
                            <Skeleton
                                key={i}
                                className="h-96 rounded-[1.75rem] bg-gray-200 dark:bg-gray-800"
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // Display first 7 meals (first added)
    const displayMeals = [...meals]
        .sort((a, b) => new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime())
        .slice(0, 7);

    const getTag = (index: number) => {
        const tags = [
            { tag: "Best Seller", color: "bg-orange-500" },
            { tag: "20% Off", color: "bg-red-500" },
            { tag: "Hot Deal", color: "bg-orange-600" },
            { tag: "Popular", color: "bg-purple-500" },
            { tag: "10% Off", color: "bg-red-500" },
            { tag: "Best Seller", color: "bg-orange-500" },
            { tag: "Healthy", color: "bg-green-500" },
        ];
        return tags[index % tags.length];
    };

    return (
        <section className="relative py-20 sm:py-24 2xl:py-32 bg-[#FDFBF7] dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-200/30 dark:bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-yellow-100/40 dark:bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-20 mb-10 sm:mb-14 2xl:mb-20 relative z-10">
                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6">
                    <div className="text-center sm:text-left">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-orange-600 dark:text-orange-400 uppercase">
                                Trending Now
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                            Featured{" "}
                            <span className="text-orange-500">Meals.</span>
                        </h2>

                        <p className="mt-3 text-sm sm:text-base 2xl:text-lg text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
                            Handpicked favorites made to satisfy your cravings. Discover what everyone is loving right now.
                        </p>
                    </div>

                    <Link
                        href="/meals"
                        className="hidden sm:inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm font-bold text-gray-800 dark:text-gray-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group shadow-sm"
                    >
                        Explore All Meals
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-20 relative z-10">
                <div className="flex overflow-x-auto gap-5 sm:gap-7 pb-8 pt-3 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible lg:gap-6">
                    {displayMeals.map((meal, index) => {
                        const tag = getTag(index);
                        const isThisAdding = addingId === meal.id;

                        return (
                            <Link
                                key={meal.id}
                                href={`/meals/${meal.id}`}
                                className="group relative w-70 sm:w-[320px] shrink-0 snap-start lg:w-full bg-white dark:bg-gray-900 rounded-[1.75rem] 2xl:rounded-[2rem] p-3 2xl:p-4 border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_-15px_rgba(249,115,22,0.18)] transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="relative w-full h-52.5 sm:h-57.5 2xl:h-70 rounded-[1.35rem] 2xl:rounded-[1.6rem] overflow-hidden">
                                    {meal.image ? (
                                        <Image
                                            src={meal.image}
                                            alt={meal.name}
                                            fill
                                            sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 300px"
                                            quality={90}
                                            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-orange-50 dark:bg-orange-500/10 text-orange-400 text-4xl font-bold">
                                            {meal.name.charAt(0)}
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

                                    <div className={`absolute top-3 left-3 ${tag.color} text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5`}>
                                        {tag.tag === "Best Seller" && <Star className="w-3 h-3 fill-white" />}
                                        {tag.tag === "Hot Deal" && <Flame className="w-3 h-3 fill-white" />}
                                        {tag.tag === "Healthy" && <Sparkles className="w-3 h-3" />}
                                        {tag.tag}
                                    </div>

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
                                        aria-label={`Add ${meal.name} to cart`}
                                        onClick={(e) => handleAddToCart(e, meal)}
                                        disabled={isThisAdding || isAdding}
                                        className="absolute bottom-3 right-3 w-11 h-11 2xl:w-12 2xl:h-12 rounded-full bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed z-10"
                                    >
                                        {isThisAdding ? (
                                            <Loader2 className="w-5 h-5 2xl:w-6 2xl:h-6 animate-spin" />
                                        ) : (
                                            <Plus className="w-5 h-5 2xl:w-6 2xl:h-6" />
                                        )}
                                    </button>
                                </div>

                                <div className="px-2 pt-4 pb-2 2xl:px-3 2xl:pt-5">
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <p className="text-[11px] 2xl:text-xs font-extrabold text-orange-500 uppercase tracking-[0.12em] truncate">
                                            {meal.provider?.restaurantName || "Foodelia"}
                                        </p>

                                        <div className="shrink-0 flex items-center gap-1.5 text-[10px] 2xl:text-xs text-gray-500 dark:text-gray-400 font-semibold bg-gray-50 dark:bg-white/5 px-2.5 py-1.5 rounded-full">
                                            <Clock className="w-3.5 h-3.5" />
                                            {meal.time || "30-40 min"}
                                        </div>
                                    </div>

                                    <h3 className="text-lg 2xl:text-xl font-extrabold text-gray-900 dark:text-white mb-4 truncate group-hover:text-orange-500 transition-colors duration-300">
                                        {meal.name}
                                    </h3>

                                    <div className="flex items-end justify-between border-t border-gray-100 dark:border-gray-800 pt-3">
                                        <div>
                                            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                                                Price
                                            </p>
                                            <p className="text-2xl 2xl:text-3xl font-black text-gray-950 dark:text-white tracking-tight">
                                                ৳{meal.price}
                                            </p>
                                        </div>

                                        <span className="text-sm 2xl:text-base font-semibold text-gray-400 line-through mb-1">
                                            ৳{Number(meal.price) + 100}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}

                    <Link
                        href="/meals"
                        className="relative w-70 sm:w-[320px] shrink-0 snap-start lg:w-full lg:min-h-100 2xl:min-h-115 rounded-[1.75rem] 2xl:rounded-[2rem] border border-orange-100 dark:border-orange-500/10 bg-linear-to-br from-orange-50 via-[#FFF9F1] to-white dark:from-orange-500/10 dark:via-gray-900 dark:to-gray-900 flex flex-col items-center justify-center text-center p-8 group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(249,115,22,0.12)] overflow-hidden"
                    >
                        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-orange-200/30 dark:bg-orange-500/10 blur-3xl group-hover:scale-150 transition-transform duration-700" />

                        <div className="relative z-10 w-16 h-16 2xl:w-20 2xl:h-20 rounded-2xl bg-white dark:bg-gray-800 shadow-md flex items-center justify-center mb-5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                            <ShoppingBag className="w-7 h-7 2xl:w-8 2xl:h-8 text-orange-500" />
                        </div>

                        <h3 className="relative z-10 text-xl 2xl:text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
                            More to Explore
                        </h3>

                        <p className="relative z-10 text-sm 2xl:text-base text-gray-500 dark:text-gray-400 max-w-55 leading-relaxed mb-6">
                            Discover more delicious meals waiting for you.
                        </p>

                        <span className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 text-white text-sm font-bold shadow-lg shadow-orange-500/20 group-hover:bg-orange-600 transition-colors">
                            View All Meals
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                </div>

                <div className="flex justify-center mt-5 sm:hidden">
                    <Link
                        href="/meals"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm font-bold text-gray-800 dark:text-gray-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group shadow-sm"
                    >
                        Explore All Meals
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                </div>
            </div>
        </section>
    );
}