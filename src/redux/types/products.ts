
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sellPrice: number;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface UpdateProductRequest {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  sellPrice?: number;
  image?: string;
}