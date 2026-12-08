"use client";

import { useState } from "react";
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
import { toast } from "sonner";

interface Meal {
    id: string;
    name: string;
    price: number;
    category: string;
    isAvailable: boolean;
    image: string;
}

const initialMeals: Meal[] = [
    {
        id: "1",
        name: "Special Chicken Biryani",
        price: 350,
        category: "Biryani",
        isAvailable: true,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop&q=80",
    },
    {
        id: "2",
        name: "Beef Tehari",
        price: 300,
        category: "Rice",
        isAvailable: false,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&auto=format&fit=crop",
    },
];

export default function ProviderMenuPage() {
    const [meals, setMeals] = useState<Meal[]>(initialMeals);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        image: "",
        isAvailable: true,
    });

    const resetForm = () => {
        setFormData({ name: "", price: "", category: "", image: "", isAvailable: true });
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
            price: meal.price.toString(),
            category: meal.category,
            image: meal.image,
            isAvailable: meal.isAvailable,
        });
        setIsEditModalOpen(true);
    };

    const handleOpenDelete = (meal: Meal) => {
        setSelectedMeal(meal);
        setIsDeleteModalOpen(true);
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newMeal: Meal = {
            id: Math.random().toString(36).substr(2, 9),
            name: formData.name,
            price: Number(formData.price),
            category: formData.category,
            image: formData.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop",
            isAvailable: formData.isAvailable,
        };
        setMeals([newMeal, ...meals]);
        toast.success("Meal added successfully");
        setIsAddModalOpen(false);
        resetForm();
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedMeal) return;

        const updatedMeals = meals.map((m) =>
            m.id === selectedMeal.id
                ? {
                    ...m,
                    name: formData.name,
                    price: Number(formData.price),
                    category: formData.category,
                    image: formData.image,
                    isAvailable: formData.isAvailable,
                }
                : m
        );

        setMeals(updatedMeals);
        toast.success("Meal updated successfully");
        setIsEditModalOpen(false);
        resetForm();
    };

    const handleDeleteSubmit = () => {
        if (!selectedMeal) return;
        setMeals(meals.filter((m) => m.id !== selectedMeal.id));
        toast.success("Meal deleted successfully");
        setIsDeleteModalOpen(false);
        resetForm();
    };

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
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">

                                <img
                                    src={meal.image}
                                    alt={meal.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white leading-snug line-clamp-2">
                                    {meal.name}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1">
                                    {meal.category}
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
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">
                                    Meal
                                </th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">
                                    Price
                                </th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">
                                    Category
                                </th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">
                                    Status
                                </th>
                                <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300 text-right">
                                    Actions
                                </th>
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
                                            <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">

                                                <img
                                                    src={meal.image}
                                                    alt={meal.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            <span className="font-bold text-sm text-gray-900 dark:text-white min-w-0">
                                                {meal.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4 font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                        ৳{meal.price}
                                    </td>

                                    <td className="p-4 text-sm text-gray-500">
                                        {meal.category}
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${meal.isAvailable
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {meal.isAvailable ? "Available" : "Unavailable"}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => handleOpenEdit(meal)}
                                                className="h-8 w-8 rounded-full"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => handleOpenDelete(meal)}
                                                className="h-8 w-8 rounded-full text-red-500 hover:text-red-600"
                                            >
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
                                <Input
                                    id="add-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. Chicken Biryani"
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="add-price">Price (BDT)</Label>
                                <Input
                                    id="add-price"
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    placeholder="e.g. 350"
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="add-category">Category</Label>
                                <Input
                                    id="add-category"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    placeholder="e.g. Biryani"
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="add-image">Image URL (Optional)</Label>
                                <Input
                                    id="add-image"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://example.com/image.jpg"
                                    className="h-12 text-base"
                                />
                            </div>
                        </div>
                        <DialogFooter className="pt-4 gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)} className="h-12 px-6 rounded-xl">
                                Cancel
                            </Button>
                            <Button type="submit" className="h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold">
                                Save Meal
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
                                <Input
                                    id="edit-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-price">Price (BDT)</Label>
                                <Input
                                    id="edit-price"
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-category">Category</Label>
                                <Input
                                    id="edit-category"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-image">Image URL</Label>
                                <Input
                                    id="edit-image"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    className="h-12 text-base"
                                />
                            </div>
                        </div>
                        <DialogFooter className="pt-4 gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)} className="h-12 px-6 rounded-xl">
                                Cancel
                            </Button>
                            <Button type="submit" className="h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold">
                                Update Meal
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
                        <Button type="button" variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="h-12 px-6 rounded-xl">
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleDeleteSubmit} className="h-12 px-8 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold">
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}