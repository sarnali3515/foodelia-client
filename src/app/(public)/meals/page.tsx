"use client";

import { useMemo, useState } from "react";
import { MealsFilter } from "@/components/meals/MealsFilter";
import { MealsGrid } from "@/components/meals/MealsGrid";
import { MealsSidebar } from "@/components/meals/MealsSidebar";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { useMeals } from "@/hooks/meals";
import { useCategories } from "@/hooks/categories";

export default function MealsPage() {
    const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState("");
    const [minRating, setMinRating] = useState(0);
    const [maxPrice, setMaxPrice] = useState(1500);

    const { meals, isLoading } = useMeals({
        search: searchQuery,
        categoryId: selectedCategoryId,
        // minRating,
        maxPrice,
    });
    const filteredMeals = useMemo(() => {
        return meals.filter((meal) => {
            const rating = meal.rating ?? 0;
            return rating >= minRating;
        });
    }, [meals, minRating]);

    const { categories: fetchedCategories } = useCategories();

    const categories = fetchedCategories || [];

    const clearFilters = () => {
        setMinRating(0);
        setMaxPrice(1500);
        setSelectedCategoryId("");
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-20 lg:pb-0">

            <div className="relative py-10 sm:py-16 lg:py-20 text-center overflow-hidden bg-gray-900">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop')" }}
                ></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-black/30"></div>
                <div className="absolute inset-0 bg-orange-600/20 mix-blend-overlay"></div>

                <div className="relative z-10 container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight text-white drop-shadow-lg">
                        Explore Delicious <span className="text-orange-400">Meals</span>
                    </h1>
                </div>
            </div>

            <MealsFilter
                categories={categories}
                selectedCategoryId={selectedCategoryId}
                onSelectCategory={setSelectedCategoryId}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 py-10">
                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    <div className="flex-1 w-full">
                        <MealsGrid
                            meals={filteredMeals}
                            isLoading={isLoading}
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

            <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
                <Sheet>
                    <SheetTrigger
                        render={
                            <Button className="rounded-full h-14 px-8 bg-gray-900 hover:bg-gray-800 text-white shadow-2xl flex items-center gap-2">
                                <SlidersHorizontal className="w-5 h-5" />
                                Filters
                            </Button>
                        }
                    />

                    <SheetContent side="bottom" className="h-[80vh] rounded-t-[2rem] px-0 pb-10 overflow-y-auto">
                        <SheetHeader className="px-6 pb-4 border-b border-gray-100 dark:border-gray-800">
                            <SheetTitle className="text-left text-xl font-black">Filter Meals</SheetTitle>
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
    );
}