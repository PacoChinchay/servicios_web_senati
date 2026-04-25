import { Product } from "@prisma/client";
import {
  CreateProductInput,
  UpdateProductInput,
  IProductService,
  IProductRepository,
  ProductListResult,
} from "./interfaces";

export class ProductService implements IProductService {
  constructor(private repository: IProductRepository) {}

  async create(data: CreateProductInput): Promise<Product> {
    return this.repository.create(data);
  }

  async list(page: number, size: number): Promise<ProductListResult> {
    return this.repository.findAll(page, size);
  }

  async show(id: number): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) throw { status: 404, message: "Product not found" };
    return product;
  }

  async update(id: number, data: UpdateProductInput): Promise<Product> {
    const exists = await this.repository.findById(id);
    if (!exists) throw { status: 404, message: "Product not found" };
    return this.repository.update(id, data) as Promise<Product>;
  }

  async remove(id: number): Promise<void> {
    const exists = await this.repository.findById(id);
    if (!exists) throw { status: 404, message: "Product not found" };
    await this.repository.delete(id);
  }
}
