"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Store, Check, Minus } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart, useUpdateCartQuantity, useRemoveCartItem } from "@/hooks/cart";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

interface CartItemType {
    id: string;
    quantity: number;
    meal: {
        id: string;
        name: string;
        price: number;
        image: string;
        provider: {
            id?: string;
            restaurantName: string;
        };
    };
}

interface GroupedCart {
    restaurantName: string;
    providerId: string;
    items: CartItemType[];
}

const SELECTED_STORAGE_KEY = "foodelia_cart_selected_ids";

function loadSelectedIds(): Set<string> | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = localStorage.getItem(SELECTED_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
        return null;
    } catch {
        return null;
    }
}

function saveSelectedIds(ids: Set<string>) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(SELECTED_STORAGE_KEY, JSON.stringify([...ids]));
    } catch {
        // ignore
    }
}

export default function CartPageContent() {
    const { cartItems, isLoading, mutate } = useCart();
    const { updateQuantity } = useUpdateCartQuantity();
    const { removeItem } = useRemoveCartItem();

    const items = cartItems as CartItemType[];

    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const initializedRef = useRef(false);

    // cart empty 
    useEffect(() => {
        if (isLoading) return;
        if (items.length === 0) {
            try {
                localStorage.removeItem(SELECTED_STORAGE_KEY);
            } catch {
                // ignore
            }
            initializedRef.current = false;
            setSelectedIds(new Set());
        }
    }, [items.length, isLoading]);

    // initial selection
    useEffect(() => {
        if (isLoading) return;
        if (items.length === 0) return;
        if (initializedRef.current) return;

        const stored = loadSelectedIds();

        if (stored === null) {
            setSelectedIds(new Set(items.map((item) => item.id)));
        } else {
            const validIds = new Set(
                items.map((item) => item.id).filter((id) => stored.has(id))
            );
            setSelectedIds(validIds);
        }

        initializedRef.current = true;
    }, [items, isLoading]);

    // selection change - save to localstorage
    useEffect(() => {
        if (isLoading) return;
        if (items.length === 0) return;
        if (!initializedRef.current) return;
        saveSelectedIds(selectedIds);
    }, [selectedIds, items.length, isLoading]);

    const grouped: GroupedCart[] = useMemo(() => {
        const map = new Map<string, GroupedCart>();
        items.forEach((item) => {
            const restaurantName =
                item.meal.provider?.restaurantName || "Foodelia";
            const providerId = item.meal.provider?.id || restaurantName;

            if (!map.has(providerId)) {
                map.set(providerId, {
                    restaurantName,
                    providerId,
                    items: [],
                });
            }
            map.get(providerId)!.items.push(item);
        });
        return Array.from(map.values());
    }, [items]);

    const selectedItems = useMemo(
        () => items.filter((item) => selectedIds.has(item.id)),
        [items, selectedIds]
    );

    const selectedItemCount = selectedItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );
    const selectedSubtotal = selectedItems.reduce(
        (sum, item) => sum + item.meal.price * item.quantity,
        0
    );
    const deliveryFee = 0;
    const selectedTotal = selectedSubtotal + deliveryFee;

    const checkoutHref =
        selectedIds.size > 0
            ? `/checkout?items=${Array.from(selectedIds).join(",")}`
            : "/checkout";

    const allSelected =
        items.length > 0 && items.every((item) => selectedIds.has(item.id));
    const someSelected =
        items.some((item) => selectedIds.has(item.id)) && !allSelected;

    const handleToggleAll = () => {
        if (allSelected) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(items.map((item) => item.id)));
        }
    };

    const handleToggleItem = (id: string) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const handleToggleRestaurant = (group: GroupedCart) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            const allInGroup = group.items.every((i) => next.has(i.id));

            if (allInGroup) {
                group.items.forEach((i) => next.delete(i.id));
            } else {
                group.items.forEach((i) => next.add(i.id));
            }
            return next;
        });
    };

    const handleUpdateQuantity = async (id: string, newQty: number) => {
        const optimisticData = {
            success: true,
            data: items.map((item) =>
                item.id === id ? { ...item, quantity: newQty } : item
            ),
            summary: {
                cartTotal: items.reduce(
                    (sum, item) =>
                        sum +
                        item.meal.price *
                        (item.id === id ? newQty : item.quantity),
                    0
                ),
                itemCount: items.reduce(
                    (sum, item) =>
                        sum + (item.id === id ? newQty : item.quantity),
                    0
                ),
            },
        };

        try {
            await mutate(
                async () => {
                    await updateQuantity({ cartItemId: id, quantity: newQty });
                    return optimisticData as any;
                },
                {
                    optimisticData: optimisticData as any,
                    rollbackOnError: true,
                    revalidate: false,
                }
            );
        } catch {
            toast.error("Failed to update quantity");
        }
    };

    const handleRemove = async (id: string) => {
        const optimisticData = {
            success: true,
            data: items.filter((item) => item.id !== id),
            summary: {
                cartTotal: items
                    .filter((item) => item.id !== id)
                    .reduce((sum, item) => sum + item.meal.price * item.quantity, 0),
                itemCount: items
                    .filter((item) => item.id !== id)
                    .reduce((sum, item) => sum + item.quantity, 0),
            },
        };

        try {
            await mutate(
                async () => {
                    await removeItem({ cartItemId: id });
                    return optimisticData as any;
                },
                {
                    optimisticData: optimisticData as any,
                    rollbackOnError: true,
                    revalidate: false,
                }
            );

            setSelectedIds((prev) => {
                const next = new Set(prev);
                next.delete(id);
                return next;
            });

            toast.success("Item removed from cart");
        } catch {
            toast.error("Failed to remove item");
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-24 pb-16">
                <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <Skeleton className="h-12 w-48 mb-8" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8 space-y-4">
                            <Skeleton className="h-32 rounded-2xl" />
                            <Skeleton className="h-32 rounded-2xl" />
                        </div>
                        <div className="lg:col-span-4">
                            <Skeleton className="h-80 rounded-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-24 pb-16">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                <div className="mb-8">
                    <Link
                        href="/meals"
                        className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white flex items-center gap-3">
                        Your Cart{" "}
                        <span className="bg-orange-100 text-orange-600 text-lg py-1 px-3 rounded-full">
                            {totalItemCount}
                        </span>
                    </h1>
                </div>

                {items.length === 0 ? (
                    <div className="text-center py-14 md:py-32 bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800">
                        <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            Your cart is empty
                        </h2>
                        <p className="text-gray-500 mb-8">
                            Looks like you haven&apos;t added anything to your cart
                            yet.
                        </p>
                        <Link href="/meals">
                            <button className="bg-orange-500 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-colors">
                                Browse Meals
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-8 flex flex-col gap-6">
                            <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 px-4 py-3">
                                <button
                                    type="button"
                                    onClick={handleToggleAll}
                                    className="flex items-center gap-2.5 text-sm font-bold text-gray-700 dark:text-gray-200"
                                >
                                    <span
                                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${allSelected
                                            ? "bg-orange-500 border-orange-500 text-white"
                                            : someSelected
                                                ? "bg-orange-500/20 border-orange-500 text-orange-500"
                                                : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                                            }`}
                                    >
                                        {allSelected && (
                                            <Check className="w-3.5 h-3.5" />
                                        )}
                                        {someSelected && !allSelected && (
                                            <Minus className="w-3.5 h-3.5" />
                                        )}
                                    </span>
                                    Select All ({items.length})
                                </button>

                                {selectedIds.size > 0 && (
                                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                        {selectedItemCount} selected
                                    </span>
                                )}
                            </div>

                            {grouped.map((group) => {
                                const allInGroup = group.items.every((item) =>
                                    selectedIds.has(item.id)
                                );
                                const someInGroup = group.items.some((item) =>
                                    selectedIds.has(item.id)
                                );

                                return (
                                    <div
                                        key={group.providerId}
                                        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden"
                                    >
                                        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-orange-50/60 dark:bg-orange-500/5 border-b border-gray-100 dark:border-gray-800">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleToggleRestaurant(group)
                                                }
                                                aria-label={`Select all items from ${group.restaurantName}`}
                                                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${allInGroup
                                                    ? "bg-orange-500 border-orange-500 text-white"
                                                    : someInGroup
                                                        ? "bg-orange-500/20 border-orange-500 text-orange-500"
                                                        : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                                                    }`}
                                            >
                                                {allInGroup ? (
                                                    <Check className="w-3.5 h-3.5" />
                                                ) : someInGroup ? (
                                                    <Minus className="w-3.5 h-3.5" />
                                                ) : null}
                                            </button>

                                            <Store className="w-4 h-4 text-orange-500 shrink-0" />

                                            <p className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white truncate">
                                                {group.restaurantName}
                                            </p>

                                            <span className="ml-auto text-xs font-semibold text-gray-500 dark:text-gray-400 shrink-0">
                                                {group.items.length} item
                                                {group.items.length > 1
                                                    ? "s"
                                                    : ""}
                                            </span>
                                        </div>

                                        <div className="p-3 sm:p-4 space-y-3">
                                            {group.items.map((item) => (
                                                <CartItem
                                                    key={item.id}
                                                    item={{
                                                        id: item.id,
                                                        name: item.meal.name,
                                                        price: item.meal.price,
                                                        image: item.meal.image,
                                                        restaurant:
                                                            item.meal.provider
                                                                .restaurantName,
                                                        quantity: item.quantity,
                                                    }}
                                                    onUpdateQuantity={
                                                        handleUpdateQuantity
                                                    }
                                                    onRemove={handleRemove}
                                                    selected={selectedIds.has(
                                                        item.id
                                                    )}
                                                    onToggleSelect={
                                                        handleToggleItem
                                                    }
                                                />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="lg:col-span-4 lg:sticky lg:top-24">
                            <CartSummary
                                subtotal={selectedSubtotal}
                                deliveryFee={deliveryFee}
                                total={selectedTotal}
                                itemCount={selectedItemCount}
                                checkoutHref={checkoutHref}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}