export interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: "CUSTOMER" | "PROVIDER" | "ADMIN";
    status: string | null;
    createdAt?: string;
}

export interface UsersResponse {
    success: boolean;
    data: AdminUser[];
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}