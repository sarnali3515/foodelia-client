"use client";

import { useState } from "react";
import { RestaurantsGrid } from "@/components/restaurants/RestaurantsGrid";
import { RestaurantFilter } from "@/components/restaurants/RestaurantFilter";

export default function RestaurantsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20">

            {/* Page Header */}
            <div className="relative py-10 sm:py-16 lg:py-20 text-center overflow-hidden bg-gray-900">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop')" }}
                ></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-black/30"></div>

                <div className="relative z-10 container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight text-white drop-shadow-lg">
                        Top <span className="text-orange-400">Restaurants</span>
                    </h1>

                </div>
            </div>

            {/* Search Filter */}
            <RestaurantFilter
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            {/* Grid Component */}
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 py-10">
                <RestaurantsGrid searchQuery={searchQuery} />
            </div>

        </div>
    );
}