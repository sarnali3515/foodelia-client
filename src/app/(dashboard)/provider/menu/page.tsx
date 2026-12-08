"use client";

import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dummy Data
const myMeals = [
    { id: "1", name: "Special Chicken Biryani", price: 350, category: "Biryani", isAvailable: true },
    { id: "2", name: "Beef Tehari", price: 300, category: "Rice", isAvailable: false },
];

export default function ProviderMenuPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-gray-950 dark:text-white">Manage Menu</h1>
                    <p className="text-gray-500 mt-1">Add, edit or remove your meals.</p>
                </div>
                <Button className="rounded-full bg-orange-500 hover:bg-orange-600 font-bold">
                    <Plus className="w-4 h-4 mr-2" /> Add Meal
                </Button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-gray-800">
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Meal Name</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Price</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Category</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Status</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myMeals.map((meal) => (
                            <tr key={meal.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5">
                                <td className="p-4 font-bold text-gray-900 dark:text-white">{meal.name}</td>
                                <td className="p-4 font-bold text-gray-900 dark:text-white">৳{meal.price}</td>
                                <td className="p-4 text-sm text-gray-500">{meal.category}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${meal.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                        {meal.isAvailable ? "Available" : "Unavailable"}
                                    </span>
                                </td>
                                <td className="p-4 flex items-center justify-end gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full"><Edit className="w-4 h-4" /></Button>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full text-red-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}