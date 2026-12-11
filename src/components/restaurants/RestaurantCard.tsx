
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Clock, UtensilsCrossed } from "lucide-react";
import { Provider } from "@/types/provider";

interface RestaurantCardProps {
    provider: Provider;
}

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

export function RestaurantCard({ provider }: RestaurantCardProps) {
    const [coverError, setCoverError] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const coverImage = provider.coverImage;
    const logoImage = provider.logo;
    const rating = provider.rating;

    const restaurantInitial =
        provider.restaurantName?.charAt(0)?.toUpperCase() || "R";

    const openingTime = provider.openingTime
        ? formatTime(provider.openingTime)
        : "";

    const closingTime = provider.closingTime
        ? formatTime(provider.closingTime)
        : "";

    return (
        <Link
            href={`/restaurants/${provider.id}`}
            className="group relative rounded-[2rem] overflow-hidden h-85 shadow-lg hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-end bg-linear-to-br from-[#35231B] via-[#62402D] to-[#241914]"
        >
            {coverImage && !coverError ? (
                <Image
                    src={coverImage}
                    alt={provider.restaurantName}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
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

            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent opacity-90" />

            <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-10">
                {typeof rating === "number" && (
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {rating.toFixed(1)}
                    </div>
                )}

                {openingTime && closingTime && (
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold shadow-lg">
                        <Clock className="w-3.5 h-3.5" />
                        {openingTime} - {closingTime}
                    </div>
                )}
            </div>

            <div className="relative p-6 sm:p-8 z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="relative w-12 h-12 rounded-full border-2 border-white shadow-xl overflow-hidden shrink-0 bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                        {logoImage && !logoError ? (
                            <Image
                                src={logoImage}
                                alt={`${provider.restaurantName} logo`}
                                fill
                                sizes="48px"
                                className="object-cover"
                                onError={() => setLogoError(true)}
                            />
                        ) : (
                            <span className="text-orange-600 dark:text-orange-300 text-lg font-black">
                                {restaurantInitial}
                            </span>
                        )}
                    </div>

                    <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                            {provider.restaurantName}
                        </h3>

                        {provider.address && (
                            <div className="flex items-center gap-1 text-gray-300 text-xs sm:text-sm mt-1 font-medium">
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span className="line-clamp-1">
                                    {provider.address}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {provider._count && (
                    <p className="text-orange-400 text-xs font-bold mt-2">
                        {provider._count.meals} Meals Available
                    </p>
                )}
            </div>
        </Link>
    );
}
