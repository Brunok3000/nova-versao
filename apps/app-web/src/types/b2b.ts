export interface Supplier {
    id: string;
    businessId: string;
    name: string;
    category: string;
    description: string;
    logo: string;
    rating: number;
    reviewCount: number;
    location: string;
    products: string[];
    verified: boolean;
    minOrder?: number;
    deliveryTime?: string;
}

export interface QuoteItem {
    productId: string;
    name: string;
    quantity: number;
    unit: string;
    specifications?: string;
    estimatedPrice?: number;
}

export interface Quote {
    id: string;
    requesterId: string;
    requesterName: string;
    supplierId: string;
    supplierName: string;
    items: QuoteItem[];
    total?: number;
    status: 'pending' | 'accepted' | 'rejected' | 'negotiating' | 'completed';
    message?: string;
    response?: string;
    createdAt: string;
    updatedAt: string;
    expiresAt?: string;
}

export interface B2BConnection {
    id: string;
    business1Id: string;
    business1Name: string;
    business2Id: string;
    business2Name: string;
    status: 'pending' | 'accepted' | 'rejected';
    createdAt: string;
    lastInteraction?: string;
}

export interface B2BMessage {
    id: string;
    conversationId: string;
    senderId: string;
    senderName: string;
    receiverId: string;
    content: string;
    read: boolean;
    createdAt: string;
}

export interface B2BCategory {
    id: string;
    name: string;
    icon: string;
    description: string;
    supplierCount: number;
}
