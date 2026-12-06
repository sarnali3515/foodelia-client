"use client";

import { useState } from "react";
import { Star, Clock, MapPin, Minus, Plus, ShoppingBag, ShieldCheck, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Link from "next/link";
import { MealReviews } from "./MealReviews";

// Dummy Data
const meal = {
    id: "1",
    name: "Special Chicken Kacchi Biryani",
    restaurant: "Kacchi Bhai",
    restaurantAddress: "Dhanmondi, Dhaka",
    price: 350,
    oldPrice: 450,
    rating: 4.8,
    reviewsCount: 124,
    time: "30-40 min",
    description: "A mouth-watering plate of authentic Kacchi Biryani made with premium basmati rice, tender mutton, and a blend of traditional spices. Served with borhani and salad.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop",
    tags: ["Bestseller", "Spicy", "Halal"],
    calories: "650 kcal",
};

export function MealDetails({ id }: { id: string }) {
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        // api later
        setTimeout(() => {
            toast.success(`${quantity} x ${meal.name} added to cart!`);
            setIsAdding(false);
        }, 1000);
    };

    const increment = () => setQuantity((prev) => prev + 1);
    const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 md:pt-24 pb-24 md:pb-16">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 xl:px-10 2xl:px-16">

                {/* Mobile Back Button */}
                <div className="md:hidden mb-4">
                    <Link href="/meals" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Meals
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.06)] overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col lg:flex-row">

                    {/* Left Column: Image & Restaurant Info */}
                    <div className="w-full lg:w-1/2 p-4 sm:p-5 lg:p-6 2xl:p-8">
                        <div className="relative w-full h-64 sm:h-80 lg:h-100 2xl:h-125 rounded-[1.5rem] overflow-hidden group">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={meal.image}
                                alt={meal.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />

                            {/* Tags */}
                            <div className="absolute top-4 left-4 flex flex-wrap gap-2 pr-12">
                                {meal.tags.map((tag) => (
                                    <span key={tag} className="bg-white/90 dark:bg-black/70 backdrop-blur-md text-gray-900 dark:text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Favorite Button */}
                            <button className="absolute top-4 right-4 w-9 h-9 sm:w-10 sm:h-10 bg-white/90 dark:bg-black/70 backdrop-blur-md rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors shadow-sm">
                                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                        </div>

                        {/* Restaurant Info Card */}
                        <div className="mt-5 sm:mt-6 flex items-center justify-between bg-gray-50 dark:bg-white/5 rounded-2xl p-3 sm:p-4 border border-gray-100 dark:border-gray-800">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-500 font-black text-lg sm:text-xl shrink-0">
                                    {meal.restaurant.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg line-clamp-1">{meal.restaurant}</h3>
                                    <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                        <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                                        <span className="line-clamp-1">{meal.restaurantAddress}</span>
                                    </div>
                                </div>
                            </div>
                            <Button variant="outline" className="rounded-full text-[10px] sm:text-xs font-bold border-gray-200 dark:border-gray-700 h-8 sm:h-9 px-3 sm:px-4 shrink-0">
                                Menu
                            </Button>
                        </div>
                    </div>

                    {/* Right Column: Details & Actions */}
                    <div className="w-full lg:w-1/2 p-5 sm:p-6 lg:p-10 flex flex-col">

                        {/* Header Info */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                            <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 px-2.5 py-1.5 rounded-full text-xs sm:text-sm font-bold">
                                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-500 text-yellow-500" />
                                {meal.rating} <span className="text-[10px] sm:text-xs font-medium opacity-70">({meal.reviewsCount})</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-white/5 px-2.5 py-1.5 rounded-full">
                                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                {meal.time}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-green-600 dark:text-green-500 bg-green-50 dark:bg-green-500/10 px-2.5 py-1.5 rounded-full">
                                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Halal
                            </div>
                        </div>

                        <h1 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-black text-gray-950 dark:text-white leading-[1.2] mb-3 sm:mb-4 tracking-tight">
                            {meal.name}
                        </h1>

                        <p className="text-gray-600 dark:text-gray-400 text-sm 2xl:text-base leading-relaxed mb-6">
                            {meal.description}
                        </p>

                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-orange-500 font-bold bg-orange-50 dark:bg-orange-500/10 px-3 py-1 rounded-lg text-xs sm:text-sm">
                                {meal.calories}
                            </span>
                        </div>

                        {/* Divider */}
                        <hr className="border-gray-100 dark:border-gray-800 mb-6 sm:mb-8" />

                        {/* Price & Quantity */}
                        <div className="mt-auto">
                            <div className="flex items-center justify-between gap-4 mb-6">
                                <div>
                                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Total Price</p>
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        <span className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-gray-950 dark:text-white">৳{meal.price * quantity}</span>
                                        <span className="text-sm sm:text-lg text-gray-400 line-through font-medium">৳{meal.oldPrice * quantity}</span>
                                    </div>
                                </div>

                                {/* Quantity Selector */}
                                <div className="flex items-center gap-2 sm:gap-4 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-full p-1">
                                    <button
                                        onClick={decrement}
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 shadow-sm hover:bg-gray-100 transition-colors"
                                    >
                                        <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                    <span className="text-lg sm:text-xl font-black w-6 text-center text-gray-900 dark:text-white">{quantity}</span>
                                    <button
                                        onClick={increment}
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/30 hover:bg-orange-600 transition-colors"
                                    >
                                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Add to Cart Button (Mobile Fixed Bottom) */}
                            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 lg:static lg:p-0 lg:bg-transparent lg:backdrop-blur-none lg:border-none z-50">
                                <Button
                                    onClick={handleAddToCart}
                                    disabled={isAdding}
                                    className="w-full h-12 sm:h-14 2xl:h-16 rounded-xl sm:rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-base sm:text-lg font-bold shadow-xl shadow-orange-500/20 transition-all duration-300 lg:hover:-translate-y-1"
                                >
                                    {isAdding ? (
                                        "Adding to Cart..."
                                    ) : (
                                        <>
                                            <ShoppingBag className="w-5 h-5 mr-2 sm:mr-3" />
                                            Add to Cart - ৳{meal.price * quantity}
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>

                    </div>
                </div>
                <MealReviews />
            </div>

        </div>
    );
}