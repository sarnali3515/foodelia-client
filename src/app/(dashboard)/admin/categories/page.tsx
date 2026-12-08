"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Search, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Dummy Data (পরে SWR: GET /api/category)
const dummyCategories = [
    {
        id: "cat_1",
        name: "Biryani",
        description: "Aromatic rice dishes with meat or vegetables.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=150&auto=format&fit=crop",
        isActive: true,
        createdAt: "2026-12-01T10:00:00Z",
    },
    {
        id: "cat_2",
        name: "Burger",
        description: "Juicy patties with fresh buns and toppings.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop",
        isActive: true,
        createdAt: "2026-12-02T11:30:00Z",
    },
    {
        id: "cat_3",
        name: "Pizza",
        description: "Italian flatbread with cheese and toppings.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=150&auto=format&fit=crop",
        isActive: false,
        createdAt: "2026-12-03T09:15:00Z",
    },
];

export default function AdminCategoriesPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCategories = dummyCategories.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 max-w-6xl mx-auto">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-950 dark:text-white">Categories</h1>
                    <p className="text-gray-500 mt-1">Manage food categories for the platform.</p>
                </div>

                <Button className="rounded-full bg-orange-500 hover:bg-orange-600 font-bold px-6 h-11">
                    <Plus className="w-4 h-4 mr-2" /> Add Category
                </Button>
            </div>

            {/* Search Bar */}
            <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search categories..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-11 rounded-xl bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 focus-visible:ring-orange-500"
                    />
                </div>
            </div>

            {/* Categories Table */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-175">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-gray-800 text-sm">
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Category</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Description</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Status</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Created At</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCategories.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-500 font-medium">
                                        No categories found.
                                    </td>
                                </tr>
                            ) : (
                                filteredCategories.map((cat) => (
                                    <tr key={cat.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                                                    {cat.image ? (
                                                        // eslint-disable-next-line @next/next/no-img-element
                                                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <ImageIcon className="w-5 h-5 text-gray-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="font-bold text-gray-900 dark:text-white">{cat.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500 dark:text-gray-400 max-w-62.5 truncate">
                                            {cat.description || "No description"}
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${cat.isActive
                                                ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                                                : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
                                                }`}>
                                                {cat.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">
                                            {new Date(cat.createdAt).toLocaleDateString("en-GB")}
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-blue-500 hover:text-blue-600 hover:bg-blue-50">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-red-500 hover:text-red-600 hover:bg-red-50">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}