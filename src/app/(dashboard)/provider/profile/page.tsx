"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Store, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useMyProfile, useUpdateMyProfile } from "@/hooks/provider";

export default function ProviderProfilePage() {
    const { profile, isLoading, mutate } = useMyProfile();
    const { updateProfile, isUpdating } = useUpdateMyProfile();

    const [formData, setFormData] = useState({
        restaurantName: "",
        description: "",
        address: "",
        logo: "",
        coverImage: "",
        openingTime: "",
        closingTime: "",
    });

    useEffect(() => {
        if (profile) {
            const formatTime = (isoString: string | null) => {
                if (!isoString) return "";
                const date = new Date(isoString);
                const hours = String(date.getUTCHours()).padStart(2, "0");
                const minutes = String(date.getUTCMinutes()).padStart(2, "0");
                return `${hours}:${minutes}`;
            };

            setFormData({
                restaurantName: profile.restaurantName || "",
                description: profile.description || "",
                address: profile.address || "",
                logo: profile.logo || "",
                coverImage: profile.coverImage || "",
                openingTime: formatTime(profile.openingTime),
                closingTime: formatTime(profile.closingTime),
            });
        }
    }, [profile]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const toISO = (time: string) => {
                if (!time) return null;
                return new Date(`1970-01-01T${time}:00.000Z`).toISOString();
            };

            await updateProfile({
                restaurantName: formData.restaurantName,
                description: formData.description || null,
                address: formData.address,
                logo: formData.logo || null,
                coverImage: formData.coverImage || null,
                openingTime: toISO(formData.openingTime),
                closingTime: toISO(formData.closingTime),
            });
            toast.success("Profile updated successfully");
            mutate();
        } catch (error: any) {
            toast.error(error.message || "Failed to update profile");
        }
    };

    if (isLoading) {
        return (
            <div className="w-full max-w-4xl mx-auto space-y-6">
                <Skeleton className="h-48 rounded-2xl" />
                <Skeleton className="h-96 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                    My Profile
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-1">
                    Manage your restaurant information.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                    <div className="relative h-48 bg-linear-to-r from-orange-400 to-orange-600">
                        {formData.coverImage && (
                            <Image
                                src={formData.coverImage}
                                alt="Cover"
                                fill
                                className="object-cover"
                            />
                        )}
                        <div className="absolute inset-0 bg-black/30" />
                    </div>
                    <div className="relative px-6 pb-6">
                        <div className="relative -mt-16 w-32 h-32 rounded-2xl border-4 border-white dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-800 shadow-lg">
                            {formData.logo ? (
                                <Image
                                    src={formData.logo}
                                    alt="Logo"
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Store className="w-12 h-12 text-gray-400" />
                                </div>
                            )}
                        </div>
                        <div className="mt-4">
                            <h2 className="text-2xl font-black text-gray-950 dark:text-white">
                                {formData.restaurantName || "Your Restaurant"}
                            </h2>
                            <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                                <MapPin className="w-4 h-4" />
                                {formData.address || "Address not set"}
                            </p>
                            {profile?.user && (
                                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                                    <Phone className="w-4 h-4" />
                                    {profile.user.phone || "Phone not set"}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-6 space-y-5">
                    <h2 className="text-xl font-black text-gray-950 dark:text-white">
                        Restaurant Information
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="restaurantName">Restaurant Name</Label>
                            <Input
                                id="restaurantName"
                                name="restaurantName"
                                value={formData.restaurantName}
                                onChange={handleChange}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Tell customers about your restaurant"
                                className="flex w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 resize-none"
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="logo">Logo URL</Label>
                            <Input
                                id="logo"
                                name="logo"
                                value={formData.logo}
                                onChange={handleChange}
                                placeholder="https://example.com/logo.jpg"
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="coverImage">Cover Image URL</Label>
                            <Input
                                id="coverImage"
                                name="coverImage"
                                value={formData.coverImage}
                                onChange={handleChange}
                                placeholder="https://example.com/cover.jpg"
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="openingTime">Opening Time</Label>
                            <Input
                                id="openingTime"
                                name="openingTime"
                                type="time"
                                value={formData.openingTime}
                                onChange={handleChange}
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="closingTime">Closing Time</Label>
                            <Input
                                id="closingTime"
                                name="closingTime"
                                type="time"
                                value={formData.closingTime}
                                onChange={handleChange}
                                className="h-12 rounded-xl"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button
                        type="submit"
                        disabled={isUpdating}
                        className="h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        {isUpdating ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </form>
        </div>
    );
}