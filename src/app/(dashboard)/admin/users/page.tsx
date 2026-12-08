"use client";

import { Button } from "@/components/ui/button";

// Dummy Data
const users = [
    { id: "1", name: "Niha", email: "niha@gmail.com", role: "CUSTOMER", status: "ACTIVE" },
    { id: "2", name: "Kacchi Bhai", email: "kacchi@gmail.com", role: "PROVIDER", status: "ACTIVE" },
    { id: "3", name: "Bad Guy", email: "bad@gmail.com", role: "CUSTOMER", status: "SUSPENDED" },
];

export default function AdminUsersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-black text-gray-950 dark:text-white">Manage Users</h1>
                <p className="text-gray-500 mt-1">View and manage all platform users.</p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-gray-800">
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Name</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Email</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Role</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300">Status</th>
                            <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-300 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5">
                                <td className="p-4 font-bold text-gray-900 dark:text-white">{user.name}</td>
                                <td className="p-4 text-sm text-gray-500">{user.email}</td>
                                <td className="p-4">
                                    <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 dark:bg-white/10">{user.role}</span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <Button
                                        variant={user.status === "ACTIVE" ? "outline" : "default"}
                                        className={`rounded-full text-xs font-bold ${user.status === "ACTIVE" ? "text-red-500 border-red-200" : "bg-green-500 hover:bg-green-600"}`}
                                    >
                                        {user.status === "ACTIVE" ? "Suspend" : "Activate"}
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}