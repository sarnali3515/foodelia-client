"use client";

import { useState, use } from "react";
import { RestaurantHeader } from "@/components/restaurants/RestaurantHeader";
import { RestaurantMeals } from "@/components/restaurants/RestaurantMeals";
import { MealsSidebar } from "@/components/meals/MealsSidebar";
import { MealsFilter } from "@/components/meals/MealsFilter";
import { SlidersHorizontal, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { useProviderById } from "@/hooks/providers";
import { Skeleton } from "@/components/ui/skeleton";
import { Category } from "@/types/category";

export default function RestaurantDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const providerId = resolvedParams.id;

    const { provider, meals, isLoading } = useProviderById(providerId);

    const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState("");
    const [minRating, setMinRating] = useState(0);
    const [maxPrice, setMaxPrice] = useState(1000);

    const clearFilters = () => {
        setMinRating(0);
        setMaxPrice(1000);
        setSelectedCategoryId("");
    };

    // Extract unique categories from the restaurant's meals
    const categoriesMap = new Map<string, Category>();
    meals.forEach((meal: any) => {
        if (meal.category && !categoriesMap.has(meal.category.id)) {
            categoriesMap.set(meal.category.id, meal.category);
        }
    });
    const categories = Array.from(categoriesMap.values());

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-20">
                <Skeleton className="w-full h-100" />
                <div className="container mx-auto px-5 mt-10">
                    <Skeleton className="w-full h-40 rounded-2xl mb-10" />
                </div>
            </div>
        );
    }

    if (!provider) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] dark:bg-gray-950">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Restaurant not found</h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-20">
            <RestaurantHeader provider={provider} />

            <div className="mt-8">
                <MealsFilter
                    categories={categories}
                    selectedCategoryId={selectedCategoryId}
                    onSelectCategory={setSelectedCategoryId}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                />
            </div>

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 mt-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-orange-100 dark:bg-orange-500/20 text-orange-500 p-2.5 rounded-xl">
                            <UtensilsCrossed className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                            Explore Menu
                        </h2>
                    </div>

                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger
                                render={
                                    <Button className="rounded-full h-10 px-5 bg-gray-900 hover:bg-gray-800 text-white shadow-md flex items-center gap-2">
                                        <SlidersHorizontal className="w-4 h-4" />
                                        Filters
                                    </Button>
                                }
                            />
                            <SheetContent side="bottom" className="h-[60vh] rounded-t-[2rem] px-0 pb-10 overflow-y-auto">
                                <SheetHeader className="px-6 pb-4 border-b border-gray-100 dark:border-gray-800">
                                    <SheetTitle className="text-left text-xl font-black">Filter Menu</SheetTitle>
                                </SheetHeader>
                                <div className="px-6 pt-6">
                                    <div className="[&>div]:border-none [&>div]:shadow-none [&>div]:p-0">
                                        <MealsSidebar
                                            minRating={minRating}
                                            setMinRating={setMinRating}
                                            maxPrice={maxPrice}
                                            setMaxPrice={setMaxPrice}
                                            clearFilters={clearFilters}
                                        />
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="flex-1 w-full">
                        <RestaurantMeals
                            meals={meals}
                            minRating={minRating}
                            maxPrice={maxPrice}
                            selectedCategoryId={selectedCategoryId}
                            searchQuery={searchQuery}
                        />
                    </div>

                    <div className="hidden lg:block w-72 shrink-0">
                        <MealsSidebar
                            minRating={minRating}
                            setMinRating={setMinRating}
                            maxPrice={maxPrice}
                            setMaxPrice={setMaxPrice}
                            clearFilters={clearFilters}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}