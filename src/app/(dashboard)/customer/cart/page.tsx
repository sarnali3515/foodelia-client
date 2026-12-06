"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";

const initialCart = [
    {
        id: "1",
        name: "Special Chicken Kacchi Biryani",
        restaurant: "Kacchi Bhai",
        price: 350,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: "2",
        name: "Double Beef Burger",
        restaurant: "Burger King",
        price: 450,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300&auto=format&fit=crop",
    },
];

export default function CartPage() {
    const [cartItems, setCartItems] = useState(initialCart);

    // update quantity
    const handleUpdateQuantity = (id: string, newQty: number) => {
        setCartItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
        );
    };

    // remove item
    const handleRemove = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    // Total calculation
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryFee = cartItems.length > 0 ? 60 : 0;
    const total = subtotal + deliveryFee;
    const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-24 pb-16">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">

                {/* Header */}
                <div className="mb-8">
                    <Link href="/meals" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white flex items-center gap-3">
                        Your Cart <span className="bg-orange-100 text-orange-600 text-lg py-1 px-3 rounded-full">{itemCount}</span>
                    </h1>
                </div>

                {cartItems.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800">
                        <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                        <Link href="/meals">
                            <button className="bg-orange-500 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-colors">
                                Browse Meals
                            </button>
                        </Link>
                    </div>
                ) : (
                    /* Cart Layout */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Side: Items */}
                        <div className="lg:col-span-8 flex flex-col gap-4">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>

                        {/* Right Side: Summary */}
                        <div className="lg:col-span-4">
                            <CartSummary
                                subtotal={subtotal}
                                deliveryFee={deliveryFee}
                                total={total}
                                itemCount={itemCount}
                            />
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
}