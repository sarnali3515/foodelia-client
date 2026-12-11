
"use client";

import { Store, SearchX } from "lucide-react";
import { RestaurantCard } from "./RestaurantCard";
import { useProviders } from "@/hooks/providers";
import { Skeleton } from "@/components/ui/skeleton";

interface RestaurantsGridProps {
    searchQuery: string;
}

export function RestaurantsGrid({ searchQuery }: RestaurantsGridProps) {
    const { providers, isLoading } = useProviders({ search: searchQuery });

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
                    >
                        <Skeleton className="h-52 sm:h-56 w-full rounded-none" />

                        <div className="p-5 space-y-4">
                            <div className="flex items-center gap-3">
                                <Skeleton className="w-12 h-12 rounded-full shrink-0" />
                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-4 w-2/3" />
                                    <Skeleton className="h-3 w-1/3" />
                                </div>
                            </div>

                            <Skeleton className="h-3 w-full" />
                            <Skeleton className="h-3 w-4/5" />

                            <div className="flex justify-between pt-2">
                                <Skeleton className="h-8 w-20 rounded-lg" />
                                <Skeleton className="h-8 w-24 rounded-lg" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (providers.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20 sm:py-28 px-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="w-20 h-20 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mb-6">
                    {searchQuery ? (
                        <SearchX className="w-9 h-9 text-orange-500" />
                    ) : (
                        <Store className="w-9 h-9 text-orange-500" />
                    )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {searchQuery
                        ? "No restaurants found!"
                        : "No restaurants available yet"}
                </h3>

                <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
                    {searchQuery
                        ? "We couldn't find any restaurants matching your search. Try a different keyword."
                        : "There are no restaurants available right now. Please check back later."}
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {providers.map((provider) => (
                <RestaurantCard key={provider.id} provider={provider} />
            ))}
        </div>
    );
}
