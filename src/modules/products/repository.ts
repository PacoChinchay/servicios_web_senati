import { PrismaClient, Product } from "@prisma/client";
import {
  CreateProductInput,
  UpdateProductInput,
  IProductRepository,
  ProductListResult,
} from "./interfaces";

export class ProductRepository implements IProductRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateProductInput): Promise<Product> {
    return this.prisma.product.create({ data });
  }

  async findAll(page: number, size: number): Promise<ProductListResult> {
    const skip = (page - 1) * size;
    const [items, total_items] = await Promise.all([
      this.prisma.product.findMany({ skip, take: size, orderBy: { id: "desc" } }),
      this.prisma.product.count(),
    ]);
    return {
      items,
      total_items,
      total_pages: Math.ceil(total_items / size),
    };
  }

  async findById(id: number): Promise<Product | null> {
    return this.prisma.product.findUnique({ where: { id } });
  }

  async update(id: number, data: UpdateProductInput): Promise<Product | null> {
    return this.prisma.product.update({ where: { id }, data });
  }

  async delete(id: number): Promise<Product | null> {
    return this.prisma.product.delete({ where: { id } });
  }
}
