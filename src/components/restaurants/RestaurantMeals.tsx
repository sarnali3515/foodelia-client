import Link from "next/link";
import { Star, Clock, Plus } from "lucide-react";

interface Meal {
    id: string;
    name: string;
    price: number;
    image: string | null;
    rating?: number;
    time?: string;
    category?: { name: string };
}

interface RestaurantMealsProps {
    meals: Meal[];
    minRating: number;
    maxPrice: number;
    selectedCategory: string;
    searchQuery: string;
}

export function RestaurantMeals({ meals, minRating, maxPrice, selectedCategory, searchQuery }: RestaurantMealsProps) {

    // 
    const filteredMeals = meals.filter((meal) => {
        const matchRating = (meal.rating || 0) >= minRating;
        const matchPrice = meal.price <= maxPrice;
        const matchCategory = selectedCategory === "All" || meal.category?.name === selectedCategory;
        const matchSearch = meal.name.toLowerCase().includes(searchQuery.toLowerCase());

        return matchRating && matchPrice && matchCategory && matchSearch;
    });

    if (filteredMeals.length === 0) {
        return (
            <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 h-full flex flex-col items-center justify-center">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No meals found!</h3>
                <p className="text-gray-500">Try changing your filters or search.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMeals.map((meal) => (
                <Link
                    key={meal.id}
                    href={`/meals/${meal.id}`}
                    className="group relative bg-white dark:bg-gray-900 rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_-12px_rgba(249,115,22,0.2)] border border-gray-100 dark:border-gray-800 transition-all duration-500 hover:-translate-y-2 flex flex-col"
                >
                    <div className="relative w-full h-50 rounded-[1.5rem] overflow-hidden mb-4 shrink-0">
                        <img
                            src={meal.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop"}
                            alt={meal.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />

                        {/* Top Right Rating */}
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-md text-gray-900 dark:text-white text-xs font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            {meal.rating || "4.5"}
                        </div>

                        {/* Add Button */}
                        <button className="absolute bottom-3 right-3 w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:scale-110 active:scale-95 z-10">
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="px-2 pb-2 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1.5">
                            <p className="text-xs font-bold text-orange-500 uppercase tracking-wide truncate">
                                {meal.category?.name || "Special"}
                            </p>
                            <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400 font-medium bg-gray-50 dark:bg-white/5 px-2 py-1 rounded-md shrink-0">
                                <Clock className="w-3 h-3" />
                                {meal.time || "25-30 min"}
                            </div>
                        </div>
                        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-orange-500 transition-colors">
                            {meal.name}
                        </h3>
                        <div className="mt-auto flex items-center justify-between">
                            <p className="text-xl font-black text-gray-900 dark:text-white">৳{meal.price}</p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}