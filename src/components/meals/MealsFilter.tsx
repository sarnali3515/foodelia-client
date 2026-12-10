"use client";

import { useRef } from "react";
import {
    Search,
    SlidersHorizontal,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Category } from "@/types/category";

interface MealsFilterProps {
    categories: Category[];
    selectedCategoryId: string;
    onSelectCategory: (categoryId: string) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export function MealsFilter({
    categories,
    selectedCategoryId,
    onSelectCategory,
    searchQuery,
    onSearchChange,
}: MealsFilterProps) {
    const categoriesRef = useRef<HTMLDivElement>(null);

    const scrollCategories = (direction: "left" | "right") => {
        if (!categoriesRef.current) return;

        categoriesRef.current.scrollBy({
            left: direction === "left" ? -250 : 250,
            behavior: "smooth",
        });
    };

    return (
        <div className="bg-white dark:bg-gray-950 sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 shadow-sm py-3 sm:py-4">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">

                <div className="relative w-full md:w-80 lg:w-96 shrink-0">
                    <div className="absolute left-0 top-0 bottom-0 w-12 rounded-l-full bg-orange-500 flex items-center justify-center">
                        <Search className="w-4 h-4 text-white" />
                    </div>

                    <Input
                        type="text"
                        placeholder="Search for meals..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="pl-14 h-12 rounded-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus-visible:ring-orange-500 focus-visible:border-orange-400 transition-all"
                    />
                </div>

                <div className="flex items-center gap-2 w-full md:flex-1 md:min-w-0">

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Scroll categories left"
                        onClick={() => scrollCategories("left")}
                        className="rounded-full shrink-0 h-9 w-9 sm:h-10 sm:w-10 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </Button>

                    <div
                        ref={categoriesRef}
                        className="flex-1 min-w-0 overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth"
                    >
                        <div className="flex items-center gap-1.5 sm:gap-2 w-max">
                            <button
                                onClick={() => onSelectCategory("")}
                                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-300 ${selectedCategoryId === ""
                                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                                    : "bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                                    }`}
                            >
                                All
                            </button>

                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => onSelectCategory(cat.id)}
                                    className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-300 ${selectedCategoryId === cat.id
                                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                                        : "bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="rounded-full shrink-0 h-9 w-9 sm:h-10 sm:w-10 border-gray-200 dark:border-gray-800"
                            >
                                <SlidersHorizontal className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </Button>
                        </div>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Scroll categories right"
                        onClick={() => scrollCategories("right")}
                        className="rounded-full shrink-0 h-9 w-9 sm:h-10 sm:w-10 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </Button>

                </div>

            </div>
        </div>
    );
}