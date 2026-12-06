"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
    item: {
        id: string;
        name: string;
        price: number;
        image: string;
        restaurant: string;
        quantity: number;
    };
    onUpdateQuantity: (id: string, newQty: number) => void;
    onRemove: (id: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    return (
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">

            {/* Image */}
            <div className="w-full sm:w-24 h-24 shrink-0 rounded-xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>

            {/* Details */}
            <div className="flex-1 w-full text-center sm:text-left">
                <p className="text-xs font-bold text-orange-500 uppercase tracking-wide mb-1">{item.restaurant}</p>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white line-clamp-1">{item.name}</h3>
                <p className="text-lg font-black text-gray-900 dark:text-white mt-1">৳{item.price}</p>
            </div>

            {/* Actions (Quantity & Delete) */}
            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 mt-4 sm:mt-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-100 dark:border-gray-800">

                {/* Quantity Selector */}
                <div className="flex items-center gap-3 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-full p-1">
                    <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 shadow-sm hover:bg-gray-100 transition-colors"
                    >
                        <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-black w-4 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                    <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/30 hover:bg-orange-600 transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" />
                    </button>
                </div>

                {/* Remove Button */}
                <button
                    onClick={() => onRemove(item.id)}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}