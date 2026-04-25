import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { ProductRepository } from "./repository";
import { ProductService } from "./service";
import { ProductController } from "./controller";
import {
  createProductValidation,
  updateProductValidation,
  idParamValidation,
  listProductValidation,
} from "./middlewares/validations";

const prisma = new PrismaClient();
const repository = new ProductRepository(prisma);
const service = new ProductService(repository);
const controller = new ProductController(service);

const productRouter = Router();

productRouter.post("/", createProductValidation, controller.create.bind(controller));
productRouter.get("/", listProductValidation, controller.list.bind(controller));
productRouter.get("/:id", idParamValidation, controller.show.bind(controller));
productRouter.patch("/:id", updateProductValidation, controller.update.bind(controller));
productRouter.delete("/:id", idParamValidation, controller.remove.bind(controller));

export default productRouter;
