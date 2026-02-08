// Eslatma: userId DTOga kiritilmaydi, tokendan olinadi!

export interface CreateOrderDto {
  productId: number;
  quantity: number;
  shippingAddress: string;
  phoneNumber: string;
  notes?: string;
}

export interface UpdateOrderStatusDto {
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
}

export interface OrderResponseDto {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: string;
  shippingAddress: string;
  phoneNumber: string;
  notes?: string;
  product: {
    id: number;
    name: string;
    image?: string;
  };
  user: {
    id: number;
    username: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}