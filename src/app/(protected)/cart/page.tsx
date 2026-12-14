"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart, useUpdateCartQuantity, useRemoveCartItem } from "@/hooks/cart";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export default function CartPage() {
    const { cartItems, isLoading, mutate } = useCart();
    const { updateQuantity } = useUpdateCartQuantity();
    const { removeItem } = useRemoveCartItem();

    const handleUpdateQuantity = async (id: string, newQty: number) => {
        // Optimistic update
        const optimisticData = {
            success: true,
            data: cartItems.map((item) =>
                item.id === id ? { ...item, quantity: newQty } : item
            ),
            summary: {
                cartTotal: cartItems.reduce(
                    (sum, item) =>
                        sum +
                        item.meal.price * (item.id === id ? newQty : item.quantity),
                    0
                ),
                itemCount: cartItems.reduce(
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
                    return optimisticData;
                },
                {
                    optimisticData,
                    rollbackOnError: true,
                    revalidate: false,
                }
            );
        } catch {
            toast.error("Failed to update quantity");
        }
    };

    const handleRemove = async (id: string) => {
        // Optimistic update
        const optimisticData = {
            success: true,
            data: cartItems.filter((item) => item.id !== id),
            summary: {
                cartTotal: cartItems
                    .filter((item) => item.id !== id)
                    .reduce((sum, item) => sum + item.meal.price * item.quantity, 0),
                itemCount: cartItems
                    .filter((item) => item.id !== id)
                    .reduce((sum, item) => sum + item.quantity, 0),
            },
        };

        try {
            await mutate(
                async () => {
                    await removeItem({ cartItemId: id });
                    return optimisticData;
                },
                {
                    optimisticData,
                    rollbackOnError: true,
                    revalidate: false,
                }
            );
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

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
    const deliveryFee = 0;
    const total = subtotal + deliveryFee;

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-24 pb-16">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                <div className="mb-8">
                    <Link href="/meals" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white flex items-center gap-3">
                        Your Cart <span className="bg-orange-100 text-orange-600 text-lg py-1 px-3 rounded-full">{itemCount}</span>
                    </h1>
                </div>

                {cartItems.length === 0 ? (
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
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-8 flex flex-col gap-4">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={{
                                        id: item.id,
                                        name: item.meal.name,
                                        price: item.meal.price,
                                        image: item.meal.image,
                                        restaurant: item.meal.provider.restaurantName,
                                        quantity: item.quantity,
                                    }}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>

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