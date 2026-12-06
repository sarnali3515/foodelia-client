"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface RestaurantFilterProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export function RestaurantFilter({ searchQuery, onSearchChange }: RestaurantFilterProps) {
    return (
        <div className="bg-white dark:bg-gray-950 sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 shadow-sm py-4">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 flex items-center justify-center">
                <div className="relative w-full max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                        type="text"
                        placeholder="Search for restaurants by name or location..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="pl-12 h-14 rounded-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus-visible:ring-orange-500 text-base shadow-sm"
                    />
                </div>
            </div>
        </div>
    );
}