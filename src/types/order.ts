export interface OrderItem {
    id: string;
    mealId: string;
    mealName: string;
    quantity: number;
    price?: number;
    meal?: {
        id: string;
        name: string;
        price: number;
        image?: string;
        provider?: {
            id: string;
            restaurantName: string;
        };
    };
}

export interface OrderReview {
    id: string;
    mealId: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface Order {
    id: string;
    totalAmount: number;
    status: "PLACED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
    createdAt: string;
    deliveryAddress?: string;
    phone?: string;
    paymentMethod?: string;
    paymentStatus?: string;
    customer?: {
        id: string;
        name: string;
        email: string;
        image?: string;
        phone?: string;
    };
    provider?: {
        id: string;
        restaurantName: string;
    };
    orderItems: OrderItem[];
    reviews?: OrderReview[];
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

export interface CreateOrderInput {
    deliveryAddress: string;
    phone: string;
    paymentMethod?: string;
    items?: string[];
}

export interface CreateOrderResponse {
    success: boolean;
    message?: string;
    data: {
        id: string;
        [key: string]: any;
    };
}