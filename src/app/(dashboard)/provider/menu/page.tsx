"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useProviderMeals, useCreateMeal, useUpdateMeal, useDeleteMeal } from "@/hooks/meals";
import { useCategories } from "@/hooks/categories";
import { Skeleton } from "@/components/ui/skeleton";
import { Meal } from "@/types/meal";

export default function ProviderMenuPage() {
    const { meals, isLoading, mutate } = useProviderMeals();
    const { categories, isLoading: isCategoriesLoading } = useCategories();
    const { createMeal, isCreating } = useCreateMeal();
    const { updateMeal, isUpdating } = useUpdateMeal();
    const { deleteMeal, isDeleting } = useDeleteMeal();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        categoryId: "",
        image: "",
        isAvailable: true,
    });

    const resetForm = () => {
        setFormData({ name: "", price: "", categoryId: "", image: "", isAvailable: true });
        setSelectedMeal(null);
    };

    const handleOpenAdd = () => {
        resetForm();
        setIsAddModalOpen(true);
    };

    const handleOpenEdit = (meal: Meal) => {
        setSelectedMeal(meal);
        setFormData({
            name: meal.name,
            price: String(meal.price ?? ""),
            categoryId: meal.category?.id ?? "",
            image: meal.image ?? "",
            isAvailable: meal.isAvailable ?? true,
        });
        setIsEditModalOpen(true);
    };

    const handleOpenDelete = (meal: Meal) => {
        setSelectedMeal(meal);
        setIsDeleteModalOpen(true);
    };

    const handleAddSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.categoryId) {
            toast.error("Please select a category");
            return;
        }
        try {
            await createMeal({
                name: formData.name,
                price: Number(formData.price),
                categoryId: formData.categoryId,
                image: formData.image || undefined,
                isAvailable: formData.isAvailable,
            });
            toast.success("Meal added successfully");
            mutate();
            setIsAddModalOpen(false);
            resetForm();
        } catch (error: any) {
            toast.error(error.message || "Failed to add meal");
        }
    };

    const handleEditSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedMeal || !formData.categoryId) {
            toast.error("Please select a category");
            return;
        }
        try {
            await updateMeal({
                mealId: selectedMeal.id,
                name: formData.name,
                price: Number(formData.price),
                categoryId: formData.categoryId,
                image: formData.image,
                isAvailable: formData.isAvailable,
            });
            toast.success("Meal updated successfully");
            mutate();
            setIsEditModalOpen(false);
            resetForm();
        } catch (error: any) {
            toast.error(error.message || "Failed to update meal");
        }
    };

    const handleDeleteSubmit = async () => {
        if (!selectedMeal) return;
        try {
            await deleteMeal({ mealId: selectedMeal.id });
            toast.success("Meal deleted successfully");
            mutate();
            setIsDeleteModalOpen(false);
            resetForm();
        } catch (error: any) {
            toast.error(error.message || "Failed to delete meal");
        }
    };

    if (isLoading) {
        return (
            <div className="w-full min-w-0 space-y-5">
                <Skeleton className="h-12 w-64" />
                <Skeleton className="h-96 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-5 sm:space-y-6">
            <div className="flex flex-col min-[450px]:flex-row min-[450px]:items-center justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                        Manage Menu
                    </h1>
                    <p className="text-sm sm:text-base text-gray-500 mt-1">
                        Add, edit or remove your meals.
                    </p>
                </div>

                <Button
                    onClick={handleOpenAdd}
                    className="w-full min-[450px]:w-auto h-10 sm:h-11 rounded-xl sm:rounded-full bg-orange-500 hover:bg-orange-600 font-bold shrink-0"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Meal
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:hidden">
                {meals.map((meal) => (
                    <div
                        key={meal.id}
                        className="bg-white dark:bg-gray-900 p-3 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                                {meal.image ? (
                                    <Image
                                        src={meal.image}
                                        alt={meal.name}
                                        fill
                                        sizes="80px"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <Plus className="w-6 h-6 text-gray-400" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white leading-snug line-clamp-2">
                                    {meal.name}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1">
                                    {meal.category?.name || "Uncategorized"}
                                </p>

                                <p className="text-base font-black text-orange-500 mt-1">
                                    ৳{meal.price}
                                </p>
                            </div>

                            <span
                                className={`shrink-0 px-2 py-1 rounded-full text-[10px] font-bold ${meal.isAvailable
                                    ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                                    : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                                    }`}
                            >
                                {meal.isAvailable ? "Available" : "Unavailable"}
                            </span>
                        </div>

                        <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleOpenEdit(meal)}
                                className="w-9 h-9 rounded-lg"
                            >
                                <Edit className="w-4 h-4" />
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleOpenDelete(meal)}
                                className="w-9 h-9 rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="hidden sm:block bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-gray-800">
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Meal</th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Price</th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Category</th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Status</th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {meals.map((meal) => (
                                <tr
                                    key={meal.id}
                                    className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="relative w-14 h-14 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                                                {meal.image ? (
                                                    <Image
                                                        src={meal.image}
                                                        alt={meal.name}
                                                        fill
                                                        sizes="56px"
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Plus className="w-6 h-6 text-gray-400" />
                                                    </div>
                                                )}
                                            </div>
                                            <span className="font-bold text-sm text-gray-900 dark:text-white min-w-0">{meal.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                        ৳{meal.price}
                                    </td>
                                    <td className="p-4 text-sm text-gray-500">
                                        {meal.category?.name || "Uncategorized"}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${meal.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                            {meal.isAvailable ? "Available" : "Unavailable"}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button type="button" variant="outline" size="icon" onClick={() => handleOpenEdit(meal)} className="h-8 w-8 rounded-full">
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button type="button" variant="outline" size="icon" onClick={() => handleOpenDelete(meal)} className="h-8 w-8 rounded-full text-red-500 hover:text-red-600">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogContent className="sm:max-w-150 p-6">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">Add New Meal</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddSubmit} className="space-y-5 py-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="add-name">Meal Name</Label>
                                <Input id="add-name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Chicken Biryani" required className="h-12 text-base rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="add-price">Price (BDT)</Label>
                                <Input id="add-price" type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} placeholder="e.g. 350" required className="h-12 text-base rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="add-category">Category</Label>
                                <Select
                                    value={formData.categoryId}
                                    onValueChange={(value) => setFormData({ ...formData, categoryId: value as string })}
                                >
                                    <SelectTrigger id="add-category" className="h-12 w-full text-base rounded-xl bg-transparent">
                                        <SelectValue placeholder="Select a category">
                                            {categories.find((c) => c.id === formData.categoryId)?.name}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {isCategoriesLoading ? (
                                            <div className="p-2 text-sm text-gray-500">Loading...</div>
                                        ) : (
                                            categories.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="add-image">Image URL (Optional)</Label>
                                <Input id="add-image" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://example.com/image.jpg" className="h-12 text-base rounded-xl" />
                            </div>
                        </div>
                        <DialogFooter className="pt-4 gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)} className="h-12 px-6 rounded-xl">Cancel</Button>
                            <Button type="submit" disabled={isCreating} className="h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold">
                                {isCreating ? "Saving..." : "Save Meal"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent className="sm:max-w-150 p-6">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">Edit Meal</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEditSubmit} className="space-y-5 py-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-name">Meal Name</Label>
                                <Input id="edit-name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="h-12 text-base rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-price">Price (BDT)</Label>
                                <Input id="edit-price" type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required className="h-12 text-base rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-category">Category</Label>
                                <Select
                                    value={formData.categoryId}
                                    onValueChange={(value) => setFormData({ ...formData, categoryId: value as string })}
                                >
                                    <SelectTrigger id="edit-category" className="h-12 w-full text-base rounded-xl bg-transparent">
                                        <SelectValue placeholder="Select a category">
                                            {categories.find((c) => c.id === formData.categoryId)?.name}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {isCategoriesLoading ? (
                                            <div className="p-2 text-sm text-gray-500">Loading...</div>
                                        ) : (
                                            categories.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-image">Image URL</Label>
                                <Input id="edit-image" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} className="h-12 text-base rounded-xl" />
                            </div>
                        </div>
                        <DialogFooter className="pt-4 gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)} className="h-12 px-6 rounded-xl">Cancel</Button>
                            <Button type="submit" disabled={isUpdating} className="h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold">
                                {isUpdating ? "Updating..." : "Update Meal"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                <DialogContent className="sm:max-w-112.5 p-6">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">Delete Meal</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                            Are you sure you want to delete <span className="font-bold text-gray-900 dark:text-white">{selectedMeal?.name}</span>? This action cannot be undone.
                        </p>
                    </div>
                    <DialogFooter className="pt-4 gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="h-12 px-6 rounded-xl">Cancel</Button>
                        <Button type="button" onClick={handleDeleteSubmit} disabled={isDeleting} className="h-12 px-8 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold">
                            {isDeleting ? "Deleting..." : "Delete"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}