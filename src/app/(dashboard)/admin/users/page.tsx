"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useAdminUsers, useUpdateUserStatus } from "@/hooks/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminUser } from "@/types/user";

export default function AdminUsersPage() {
    const { users, isLoading, mutate } = useAdminUsers();
    const { updateUserStatus, isUpdating } = useUpdateUserStatus();

    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openConfirmationModal = (user: AdminUser) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const handleStatusChange = async () => {
        if (!selectedUser) return;

        const newStatus = selectedUser.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";

        try {
            await updateUserStatus({
                userId: selectedUser.id,
                status: newStatus,
            });
            toast.success(
                `${selectedUser.name} has been ${newStatus === "ACTIVE" ? "activated" : "suspended"}.`
            );
            mutate();
            setIsModalOpen(false);
            setSelectedUser(null);
        } catch (error: any) {
            toast.error(error.message || "Failed to update user status");
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-12 w-64" />
                <Skeleton className="h-96 rounded-2xl" />
            </div>
        );
    }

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
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-gray-500 font-medium">
                                    No users found.
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="p-4 font-bold text-gray-900 dark:text-white">{user.name}</td>
                                    <td className="p-4 text-sm text-gray-500">{user.email}</td>
                                    <td className="p-4">
                                        <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 dark:bg-white/10">{user.role}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                            {user.status || "ACTIVE"}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Button
                                            onClick={() => openConfirmationModal(user)}
                                            variant={user.status === "ACTIVE" ? "outline" : "default"}
                                            className={`rounded-full text-xs font-bold ${user.status === "ACTIVE" ? "text-red-500 border-red-200" : "bg-green-500 hover:bg-green-600"}`}
                                        >
                                            {user.status === "ACTIVE" ? "Suspend" : "Activate"}
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-112.5 p-6 rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-black flex items-center gap-2">
                            {selectedUser?.status === "ACTIVE" ? (
                                <>
                                    <ShieldAlert className="w-5 h-5 text-red-500" />
                                    Suspend User
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    Activate User
                                </>
                            )}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="py-4">
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                            Are you sure you want to {selectedUser?.status === "ACTIVE" ? "suspend" : "activate"}{" "}
                            <span className="font-bold text-gray-900 dark:text-white">
                                {selectedUser?.name}
                            </span>
                            ?
                            {selectedUser?.status === "ACTIVE"
                                ? " They will not be able to access their account until reactivated."
                                : " They will regain full access to their account."}
                        </p>
                    </div>

                    <DialogFooter className="gap-2 sm:gap-3 flex-row">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 h-11 rounded-xl font-semibold"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={handleStatusChange}
                            disabled={isUpdating}
                            className={`flex-1 h-11 rounded-xl font-bold text-white ${selectedUser?.status === "ACTIVE"
                                ? "bg-red-500 hover:bg-red-600"
                                : "bg-green-500 hover:bg-green-600"
                                } disabled:opacity-50`}
                        >
                            {isUpdating
                                ? "Updating..."
                                : selectedUser?.status === "ACTIVE"
                                    ? "Yes, Suspend"
                                    : "Yes, Activate"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}