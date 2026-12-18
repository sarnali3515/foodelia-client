
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import {
    Star,
    MapPin,
    Clock,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    UtensilsCrossed,
} from "lucide-react";
import { Provider } from "@/types/provider";
import { useProviders } from "@/hooks/providers";
import { Skeleton } from "@/components/ui/skeleton";

const formatTime = (time: string) => {
    const date = new Date(time);

    if (isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
    });
};

function TopRestaurantCard({ provider }: { provider: Provider }) {
    const [coverError, setCoverError] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const restaurantInitial =
        provider.restaurantName?.charAt(0)?.toUpperCase() || "R";

    return (
        <Link
            href={`/restaurants/${provider.id}`}
            className="group relative rounded-[2rem] overflow-hidden h-90 sm:h-100 shadow-lg hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] transition-all duration-500 shrink-0 w-full sm:w-auto snap-center bg-linear-to-br from-[#35231B] via-[#62402D] to-[#241914]"
        >
            {provider.coverImage && !coverError ? (
                <Image
                    src={provider.coverImage}
                    alt={provider.restaurantName}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={90}
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    onError={() => setCoverError(true)}
                />
            ) : (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-orange-400/15 blur-3xl" />
                    <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-amber-600/20 blur-3xl" />

                    <div className="relative w-28 h-28 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center">
                        <UtensilsCrossed className="w-12 h-12 text-orange-300/70" />
                    </div>

                    <span className="absolute bottom-28 left-8 text-white/10 text-6xl font-black select-none">
                        {restaurantInitial}
                    </span>
                </div>
            )}

            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex justify-between items-start z-10">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {provider.rating?.toFixed(1) || "4.5"}
                </div>

                {provider.openingTime && (
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold shadow-lg">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTime(provider.openingTime)} - {formatTime(provider.closingTime as string)}
                    </div>
                )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 z-10">
                <div className="flex items-center gap-3 mb-4">
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-xl overflow-hidden shrink-0 bg-white flex items-center justify-center">
                        {provider.logo && !logoError ? (
                            <Image
                                src={provider.logo}
                                alt={`${provider.restaurantName} logo`}
                                fill
                                sizes="56px"
                                className="object-cover"
                                onError={() => setLogoError(true)}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-orange-100 text-orange-600 font-bold text-lg">
                                {restaurantInitial}
                            </div>
                        )}
                    </div>

                    <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-orange-400 transition-colors">
                            {provider.restaurantName}
                        </h3>

                        <div className="flex items-center gap-1 text-gray-300 text-xs sm:text-sm mt-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            {provider.address}
                        </div>
                    </div>
                </div>

                {provider._count && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-3 py-1 rounded-full font-medium">
                            {provider._count.meals} Meals Available
                        </span>
                    </div>
                )}

                <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg shadow-orange-500/40">
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
            </div>
        </Link>
    );
}

export function TopRestaurants() {
    const { providers, isLoading } = useProviders();
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (!scrollContainerRef.current) return;

        const container = scrollContainerRef.current;
        const scrollAmount = container.clientWidth * 0.85;

        container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    if (isLoading) {
        return (
            <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
                <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="space-y-3 mb-10">
                        <Skeleton className="h-8 w-48 bg-gray-200 dark:bg-gray-800" />
                        <Skeleton className="h-12 w-80 bg-gray-200 dark:bg-gray-800" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {[...Array(3)].map((_, i) => (
                            <Skeleton
                                key={i}
                                className="h-96 rounded-[2rem] bg-gray-200 dark:bg-gray-800"
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    const displayProviders = [...providers]
        .sort(
            (a, b) =>
                new Date(a.createdAt ?? 0).getTime() -
                new Date(b.createdAt ?? 0).getTime()
        )
        .slice(0, 3);

    return (
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-8 sm:mb-12 gap-5">
                    <div className="text-center sm:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                                Discover the best
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                            Top Restaurants
                        </h2>
                    </div>

                    <Link
                        href="/restaurants"
                        className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-full border border-orange-200 dark:border-orange-500/20 text-sm font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
                    >
                        View All Restaurants
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </Link>
                </div>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() => scroll("left")}
                        aria-label="Scroll restaurants left"
                        className="sm:hidden absolute left-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-gray-900 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-800 dark:text-white hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                        type="button"
                        onClick={() => scroll("right")}
                        aria-label="Scroll restaurants right"
                        className="sm:hidden absolute right-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-gray-900 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-800 dark:text-white hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>

                    <div
                        ref={scrollContainerRef}
                        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8 sm:overflow-visible sm:pb-0 scrollbar-none [&::-webkit-scrollbar]:hidden"
                    >
                        {displayProviders.map((provider) => (
                            <TopRestaurantCard
                                key={provider.id}
                                provider={provider}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex justify-center mt-5 sm:hidden">
                    <Link
                        href="/restaurants"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-orange-200 dark:border-orange-500/20 text-sm font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
                    >
                        View All Restaurants
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </Link>
                </div>

                <p className="sm:hidden text-center text-xs text-gray-400 dark:text-gray-500 mt-3">
                    Swipe or tap arrows to explore restaurants
                </p>
            </div>
        </section>
    );
}
