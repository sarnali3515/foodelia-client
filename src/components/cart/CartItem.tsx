
"use client";

import { useState } from "react";
import { Minus, Plus, Trash2, Check, CookingPot } from "lucide-react";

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
    selected?: boolean;
    onToggleSelect?: (id: string) => void;
    selectDisabled?: boolean;
}

export function CartItem({
    item,
    onUpdateQuantity,
    onRemove,
    selected = false,
    onToggleSelect,
    selectDisabled = false,
}: CartItemProps) {
    const [imageError, setImageError] = useState(false);

    return (
        <div
            className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border shadow-sm transition-all hover:shadow-md ${selected
                    ? "bg-orange-50/40 dark:bg-orange-500/5 border-orange-200 dark:border-orange-500/30"
                    : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
                }`}
        >
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 w-full">
                <button
                    type="button"
                    onClick={() => onToggleSelect?.(item.id)}
                    disabled={selectDisabled}
                    aria-label={`Select ${item.name}`}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${selected
                            ? "bg-orange-500 border-orange-500 text-white"
                            : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                        } ${selectDisabled
                            ? "opacity-40 cursor-not-allowed"
                            : "cursor-pointer"
                        }`}
                >
                    {selected && <Check className="w-3.5 h-3.5" />}
                </button>

                <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                    {item.image && !imageError ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-[#FFF1E5] via-[#FFE2C5] to-[#F8C99F] dark:from-[#35231B] dark:via-[#62402D] dark:to-[#241914]">
                            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-orange-400/20 blur-2xl" />
                            <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-amber-500/20 blur-2xl" />

                            <div className="relative w-12 h-12 rounded-full border border-orange-500/15 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-sm flex items-center justify-center shadow-sm">
                                <CookingPot className="w-6 h-6 text-orange-500/70 dark:text-orange-300/70" />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs font-bold text-orange-500 uppercase tracking-wide mb-1 line-clamp-1">
                        {item.restaurant}
                    </p>

                    <h3 className="text-sm sm:text-lg font-extrabold text-gray-900 dark:text-white leading-snug line-clamp-2">
                        {item.name}
                    </h3>

                    <p className="text-base sm:text-lg font-black text-gray-900 dark:text-white mt-1">
                        ৳{item.price}
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 sm:gap-6 border-t border-gray-100 dark:border-gray-800 sm:border-t-0 pt-3 sm:pt-0">
                <div className="flex items-center gap-2 sm:gap-3 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-full p-1">
                    <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                            onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                        }
                        className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Minus className="w-3.5 h-3.5" />
                    </button>

                    <span className="text-sm font-black w-5 text-center text-gray-900 dark:text-white tabular-nums">
                        {item.quantity}
                    </span>

                    <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/30 hover:bg-orange-600 transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" />
                    </button>
                </div>

                <button
                    type="button"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => onRemove(item.id)}
                    className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
