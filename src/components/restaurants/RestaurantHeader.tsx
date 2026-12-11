
"use client";

import { useState } from "react";
import Image from "next/image";
import {
    Star,
    MapPin,
    Clock,
    ShieldCheck,
    UtensilsCrossed,
} from "lucide-react";
import { Provider } from "@/types/provider";

interface RestaurantHeaderProps {
    provider: Provider;
}

export const formatTime = (time: string) => {
    const date = new Date(time);

    if (isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC",
    });
};

export function RestaurantHeader({ provider }: RestaurantHeaderProps) {
    const [coverError, setCoverError] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const coverImage = provider.coverImage;
    const logoImage = provider.logo;
    const rating = provider.rating;

    const restaurantInitial =
        provider.restaurantName?.charAt(0)?.toUpperCase() || "R";

    return (
        <div className="relative w-full">
            <div className="relative w-full h-75 sm:h-100 lg:h-112.5 overflow-hidden bg-linear-to-br from-[#35231B] via-[#62402D] to-[#241914]">
                {coverImage && !coverError ? (
                    <Image
                        src={coverImage}
                        alt={provider.restaurantName}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                        onError={() => setCoverError(true)}
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-orange-400/15 blur-3xl" />
                        <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-amber-600/20 blur-3xl" />

                        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center">
                            <UtensilsCrossed className="w-16 h-16 sm:w-20 sm:h-20 text-orange-300/70" />
                        </div>

                        <span className="absolute bottom-12 left-10 text-white/10 text-8xl sm:text-9xl font-black select-none">
                            {restaurantInitial}
                        </span>
                    </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10" />
            </div>

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative">
                <div className="relative -mt-20 sm:-mt-24 bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row items-center md:items-start gap-6 z-10">
                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-900 shadow-lg overflow-hidden shrink-0 bg-orange-100 dark:bg-orange-950 -mt-16 md:-mt-20 z-20 flex items-center justify-center">
                        {logoImage && !logoError ? (
                            <Image
                                src={logoImage}
                                alt={`${provider.restaurantName} logo`}
                                fill
                                sizes="128px"
                                className="object-cover"
                                onError={() => setLogoError(true)}
                            />
                        ) : (
                            <span className="text-orange-600 dark:text-orange-300 text-4xl sm:text-5xl font-black">
                                {restaurantInitial}
                            </span>
                        )}
                    </div>

                    <div className="flex-1 text-center md:text-left mt-2 md:mt-0 min-w-0">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-2">
                            <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white tracking-tight">
                                {provider.restaurantName}
                            </h1>

                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 px-3 py-1.5 rounded-full text-sm font-bold border border-green-200 dark:border-green-500/20 shrink-0">
                                <ShieldCheck className="w-4 h-4" />
                                Verified
                            </div>
                        </div>

                        {provider.description && (
                            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base mb-4 max-w-2xl">
                                {provider.description}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                            {typeof rating === "number" && (
                                <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="font-bold text-gray-900 dark:text-white">
                                        {rating.toFixed(1)}
                                    </span>
                                </div>
                            )}

                            {provider.address && (
                                <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                    <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                                    {provider.address}
                                </div>
                            )}

                            {provider.openingTime && provider.closingTime && (
                                <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                    <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                                    {formatTime(provider.openingTime)} - {formatTime(provider.closingTime)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
