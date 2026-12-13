"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Wallet, ShieldCheck, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useCart } from "@/hooks/cart";
import { useCreateOrder } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";

export default function CheckoutPage() {
    const router = useRouter();
    const { cartItems, isLoading: isCartLoading, mutate: mutateCart } = useCart();
    const { createOrder, isCreating } = useCreateOrder();

    const [formData, setFormData] = useState({
        deliveryAddress: "",
        phone: "",
        paymentMethod: "CASH_ON_DELIVERY",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
    const deliveryFee = cartItems.length > 0 ? 0 : 0;
    const total = subtotal + deliveryFee;

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.deliveryAddress.trim() || !formData.phone.trim()) {
            toast.error("Please fill in all required fields.");
            return;
        }

        try {
            const response = await createOrder({
                deliveryAddress: formData.deliveryAddress,
                phone: formData.phone,
                paymentMethod: formData.paymentMethod,
            });

            if (response?.success) {
                toast.success("Order placed successfully!");
                mutateCart();
                router.push(`/customer/orders/${response.data.id}`);
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to place order. Please try again.");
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

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] dark:bg-gray-950">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-6">Add some items to proceed with checkout.</p>
                    <Link href="/meals">
                        <Button className="rounded-full">Browse Meals</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 pt-20 pb-16">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">

                <div className="mb-8">
                    <Link href="/customer/cart" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Cart
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white">
                        Checkout
                    </h1>
                    <p className="text-gray-500 mt-2">Provide your delivery details to place the order.</p>
                </div>

                <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    <div className="lg:col-span-8 space-y-6">
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-orange-500" />
                                Delivery Information
                            </h2>

                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <Label htmlFor="deliveryAddress">Full Delivery Address *</Label>
                                    <textarea
                                        id="deliveryAddress"
                                        name="deliveryAddress"
                                        value={formData.deliveryAddress}
                                        onChange={handleChange}
                                        placeholder="House 12, Road 5, Dhanmondi, Dhaka 1205"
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
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="01712345678"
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
                                    checked={formData.paymentMethod === "CASH_ON_DELIVERY"}
                                    onChange={handleChange}
                                    className="w-5 h-5 accent-orange-500"
                                />
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                                        <CreditCard className="w-5 h-5 text-orange-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 dark:text-white">Cash on Delivery</p>
                                        <p className="text-xs text-gray-500">Pay when you receive the food.</p>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
                            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6">Order Summary</h2>

                            <div className="space-y-4 text-sm font-medium text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-100 dark:border-gray-800 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal ({itemCount} items)</span>
                                    <span className="text-gray-900 dark:text-white font-bold">৳{subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Fee</span>
                                    <span className="text-gray-900 dark:text-white font-bold">৳{deliveryFee}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                                <span className="text-3xl font-black text-orange-500">৳{total}</span>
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