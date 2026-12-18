
"use client";

import { useState, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    MapPin,
    Phone,
    Wallet,
    ShieldCheck,
    CreditCard,
    Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useCart } from "@/hooks/cart";
import { useCreateOrder } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";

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

interface RestaurantGroup {
    providerId: string;
    restaurantName: string;
    items: CartItemType[];
    subtotal: number;
    itemCount: number;
}

function CheckoutContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const { cartItems, isLoading: isCartLoading, mutate: mutateCart } = useCart();
    const { createOrder, isCreating } = useCreateOrder();

    const [formData, setFormData] = useState({
        deliveryAddress: "",
        phone: "",
        paymentMethod: "CASH_ON_DELIVERY",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        if (name === "phone") {
            const digitsOnly = value.replace(/\D/g, "").slice(0, 11);
            setFormData((prev) => ({ ...prev, phone: digitsOnly }));
            return;
        }

        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const itemsParam = searchParams.get("items");
    const selectedIds = useMemo(
        () => (itemsParam ? itemsParam.split(",").filter(Boolean) : []),
        [itemsParam]
    );

    const allItems = cartItems as CartItemType[];

    const checkoutItems = useMemo(() => {
        if (selectedIds.length === 0) return allItems;
        const set = new Set(selectedIds);
        return allItems.filter((item) => set.has(item.id));
    }, [allItems, selectedIds]);

    const groups: RestaurantGroup[] = useMemo(() => {
        const map = new Map<string, RestaurantGroup>();
        checkoutItems.forEach((item) => {
            const restaurantName =
                item.meal.provider?.restaurantName || "Foodelia";
            const providerId = item.meal.provider?.id || restaurantName;

            if (!map.has(providerId)) {
                map.set(providerId, {
                    providerId,
                    restaurantName,
                    items: [],
                    subtotal: 0,
                    itemCount: 0,
                });
            }
            const g = map.get(providerId)!;
            g.items.push(item);
            g.subtotal += item.meal.price * item.quantity;
            g.itemCount += item.quantity;
        });
        return Array.from(map.values());
    }, [checkoutItems]);

    const itemCount = checkoutItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = checkoutItems.reduce(
        (sum, item) => sum + item.meal.price * item.quantity,
        0
    );
    const deliveryFee = 0;
    const total = subtotal + deliveryFee;

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.deliveryAddress.trim() || !formData.phone.trim()) {
            toast.error("Please fill in all required fields.");
            return;
        }

        if (!/^01[3-9]\d{8}$/.test(formData.phone)) {
            toast.error("Please enter a valid 11-digit Bangladeshi phone number.");
            return;
        }

        if (groups.length === 0) {
            toast.error("No items to order.");
            return;
        }

        try {
            const createdOrderIds: string[] = [];

            for (const group of groups) {
                const response = await createOrder({
                    deliveryAddress: formData.deliveryAddress,
                    phone: formData.phone,
                    paymentMethod: formData.paymentMethod,
                    items: group.items.map((i) => i.id),
                });

                if (response?.success && response.data?.id) {
                    createdOrderIds.push(response.data.id);
                } else {
                    throw new Error("Failed to create order for a restaurant.");
                }
            }

            toast.success(
                createdOrderIds.length > 1
                    ? `Placed ${createdOrderIds.length} orders successfully!`
                    : "Order placed successfully!"
            );

            await mutateCart();

            if (createdOrderIds.length === 1) {
                router.push(`/customer/orders/${createdOrderIds[0]}`);
            } else {
                router.push("/customer/orders");
            }
        } catch (error: any) {
            toast.error(
                error.message || "Failed to place order. Please try again."
            );
        }
    };

    if (isCartLoading) {
        return (
            <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-16">
                <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <Skeleton className="h-10 w-32 mb-8" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8 space-y-6">
                            <Skeleton className="h-60 rounded-[2rem]" />
                            <Skeleton className="h-40 rounded-[2rem]" />
                        </div>
                        <div className="lg:col-span-4">
                            <Skeleton className="h-80 rounded-[2rem]" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (checkoutItems.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] dark:bg-gray-950">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        No items selected for checkout
                    </h2>
                    <p className="text-gray-500 mb-6">
                        Go back to your cart and select items to order.
                    </p>
                    <Link href="/customer/cart">
                        <Button className="rounded-full">Back to Cart</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-16">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                <div className="mb-8">
                    <Link
                        href="/customer/cart"
                        className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Cart
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white">
                        Checkout
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Provide your delivery details to place the order.
                    </p>
                </div>

                <form
                    onSubmit={handlePlaceOrder}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                    <div className="lg:col-span-8 space-y-6">
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-orange-500" />
                                Delivery Information
                            </h2>

                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <Label htmlFor="deliveryAddress">
                                        Full Delivery Address *
                                    </Label>
                                    <textarea
                                        id="deliveryAddress"
                                        name="deliveryAddress"
                                        value={formData.deliveryAddress}
                                        onChange={handleChange}
                                        placeholder="Your full address"
                                        rows={3}
                                        required
                                        className="flex w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 resize-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Contact Number *</Label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            inputMode="numeric"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="01XXXXXXXXX"
                                            minLength={11}
                                            maxLength={11}
                                            pattern="[0-9]{11}"
                                            title="Phone number must be exactly 11 digits"
                                            required
                                            className="pl-11 h-12 rounded-xl bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 focus-visible:ring-orange-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                                <Wallet className="w-5 h-5 text-orange-500" />
                                Payment Method
                            </h2>

                            <label className="flex items-center gap-4 p-4 rounded-xl border-2 border-orange-500 bg-orange-50 dark:bg-orange-500/10 cursor-pointer">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="CASH_ON_DELIVERY"
                                    checked={
                                        formData.paymentMethod ===
                                        "CASH_ON_DELIVERY"
                                    }
                                    onChange={handleChange}
                                    className="w-5 h-5 accent-orange-500"
                                />
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                                        <CreditCard className="w-5 h-5 text-orange-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 dark:text-white">
                                            Cash on Delivery
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Pay when you receive the food.
                                        </p>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
                            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6">
                                Order Summary
                            </h2>

                            <div className="space-y-3 mb-5 pb-5 border-b border-gray-100 dark:border-gray-800">
                                {groups.map((group) => (
                                    <div
                                        key={group.providerId}
                                        className="bg-orange-50/60 dark:bg-orange-500/5 rounded-xl p-3 border border-orange-100/60 dark:border-orange-500/10"
                                    >
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <Store className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                                            <p className="text-xs font-extrabold text-gray-900 dark:text-white truncate">
                                                {group.restaurantName}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-center gap-3 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                                            <span>
                                                {group.itemCount} item
                                                {group.itemCount > 1 ? "s" : ""}
                                            </span>
                                            <span className="font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                                ৳{group.subtotal}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 text-sm font-medium text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-100 dark:border-gray-800 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal ({itemCount} items)</span>
                                    <span className="text-gray-900 dark:text-white font-bold">
                                        ৳{subtotal}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Fee</span>
                                    <span className="text-gray-900 dark:text-white font-bold">
                                        ৳{deliveryFee}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold text-gray-900 dark:text-white">
                                    Total
                                </span>
                                <span className="text-3xl font-black text-orange-500">
                                    ৳{total}
                                </span>
                            </div>

                            <Button
                                type="submit"
                                disabled={isCreating}
                                className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold shadow-xl shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isCreating ? "Placing Order..." : "Place Order"}
                            </Button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-gray-400">
                                <ShieldCheck className="w-4 h-4" />
                                100% Secure Checkout
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-16">
                    <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                        <Skeleton className="h-10 w-32 mb-8" />
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            <div className="lg:col-span-8 space-y-6">
                                <Skeleton className="h-60 rounded-[2rem]" />
                                <Skeleton className="h-40 rounded-[2rem]" />
                            </div>
                            <div className="lg:col-span-4">
                                <Skeleton className="h-80 rounded-[2rem]" />
                            </div>
                        </div>
                    </div>
                </div>
            }
        >
            <CheckoutContent />
        </Suspense>
    );
}
