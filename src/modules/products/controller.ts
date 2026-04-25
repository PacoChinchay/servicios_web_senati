import { NextFunction, Request, Response } from "express";
import { IProductService } from "./interfaces";

export class ProductController {
  constructor(private service: IProductService) {}

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const product = await this.service.create(req.body);
      res.status(201).json({ data: product });
    } catch (err) {
      next(err);
    }
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = Number(req.query.page) || 1;
      const size = Number(req.query.size) || 10;
      const result = await this.service.list(page, size);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  async show(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const product = await this.service.show(id);
      res.status(200).json({ data: product });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const product = await this.service.update(id, req.body);
      res.status(200).json({ data: product });
    } catch (err) {
      next(err);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      await this.service.remove(id);
      res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
