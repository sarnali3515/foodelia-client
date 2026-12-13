export interface CreateOrderInput {
    deliveryAddress: string;
    phone: string;
    paymentMethod?: string;
}

export interface OrderItem {
    id: string;
    mealName: string;
    quantity: number;
    price?: number;
    meal?: {
        price: number;
        provider?: {
            restaurantName: string;
        };
    };
}

export interface Order {
    id: string;
    totalAmount: number;
    status: "PLACED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
    createdAt: string;
    deliveryAddress?: string;
    phone?: string;
    paymentMethod?: string;
    provider?: {
        restaurantName: string;
    };
    orderItems: OrderItem[];
}

export interface OrdersResponse {
    success: boolean;
    data: Order[];
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface OrderResponse {
    success: boolean;
    data: Order;
}

export interface CreateOrderResponse {
    success: boolean;
    message?: string;
    data: Order;
}