export interface CartItemType {
    id: string;
    userId: string;
    mealId: string;
    quantity: number;
    meal: {
        id: string;
        name: string;
        price: number;
        image: string;
        isAvailable: boolean;
        provider: {
            id: string;
            restaurantName: string;
            logo?: string;
        };
    };
}

export interface CartResponse {
    success: boolean;
    data: CartItemType[];
    summary: {
        cartTotal: number;
        itemCount: number;
    };
}