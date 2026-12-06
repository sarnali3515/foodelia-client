"use client";

import { useState } from "react";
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

// Dummy Data
const dummyProvider = {
    id: "prov_1",
    restaurantName: "Kacchi Bhai",
    description: "Authentic Hyderabadi Kacchi Biryani served with borhani and salad. We use the finest ingredients to give you a royal dining experience.",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
    logo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1920&auto=format&fit=crop",
    openingTime: "10:00 AM",
    closingTime: "11:00 PM",
    user: { name: "Kacchi Bhai Owner", email: "owner@kacchibhai.com" },
};

const restaurantMeals = [
    { id: "1", name: "Special Chicken Kacchi", price: 350, rating: 4.8, time: "30-40 min", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop", category: { name: "Biryani" } },
    { id: "2", name: "Mutton Kacchi", price: 450, rating: 4.9, time: "35-45 min", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop", category: { name: "Biryani" } },
    { id: "3", name: "Beef Tehari", price: 300, rating: 4.5, time: "25-30 min", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=600&auto=format&fit=crop", category: { name: "Rice" } },
    { id: "4", name: "Chicken Roast", price: 200, rating: 4.7, time: "20-25 min", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=600&auto=format&fit=crop", category: { name: "Sides" } },
    { id: "5", name: "Borhani", price: 60, rating: 4.8, time: "10-15 min", image: "https://images.unsplash.com/photo-1626202927661-9b2b6a2bb990?q=80&w=600&auto=format&fit=crop", category: { name: "Drinks" } },
    { id: "6", name: "Firni", price: 120, rating: 4.9, time: "15-20 min", image: "https://images.unsplash.com/photo-1571167530149-c1105da4c2c7?q=80&w=600&auto=format&fit=crop", category: { name: "Dessert" } },
];

export default function RestaurantDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    // ফিল্টার স্টেট
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [minRating, setMinRating] = useState(0);
    const [maxPrice, setMaxPrice] = useState(1000);

    const clearFilters = () => {
        setMinRating(0);
        setMaxPrice(1000);
        setSelectedCategory("All");
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-20">

            {/* Header Section */}
            <RestaurantHeader provider={dummyProvider} />

            {/* Filter Component (Top) */}
            <div className="mt-8">
                <MealsFilter
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                />
            </div>

            {/* Menu Section with Filters */}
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

                    {/* Mobile Filter Toggle (Sidebar) */}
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

                {/* Layout: Meals Grid + Desktop Sidebar */}
                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* Meals Grid */}
                    <div className="flex-1 w-full">
                        <RestaurantMeals
                            meals={restaurantMeals}
                            minRating={minRating}
                            maxPrice={maxPrice}
                            selectedCategory={selectedCategory} // 👈 পাস করা হলো
                            searchQuery={searchQuery}           // 👈 পাস করা হলো
                        />
                    </div>

                    {/* Desktop Sidebar */}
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