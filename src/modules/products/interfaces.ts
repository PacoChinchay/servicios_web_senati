import { Product } from "@prisma/client";

export interface CreateProductInput {
  name: string;
  description?: string;
  price: number;
  stock?: number;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}

export interface ProductListResult {
  items: Product[];
  total_items: number;
  total_pages: number;
}

export interface IProductRepository {
  create(data: CreateProductInput): Promise<Product>;
  findAll(page: number, size: number): Promise<ProductListResult>;
  findById(id: number): Promise<Product | null>;
  update(id: number, data: UpdateProductInput): Promise<Product | null>;
  delete(id: number): Promise<Product | null>;
}

export interface IProductService {
  create(data: CreateProductInput): Promise<Product>;
  list(page: number, size: number): Promise<ProductListResult>;
  show(id: number): Promise<Product>;
  update(id: number, data: UpdateProductInput): Promise<Product>;
  remove(id: number): Promise<void>;
}
