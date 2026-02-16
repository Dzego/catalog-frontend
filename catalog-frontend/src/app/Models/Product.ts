export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

export interface CreateProductDto {
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

export interface UpdateProductDto {
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}