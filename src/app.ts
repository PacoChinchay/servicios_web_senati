import express from "express";
import { errors } from "celebrate";
import productRouter from "./modules/products/router";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "Demo API is running" });
});

app.use("/products", productRouter);

app.use(errors());
app.use(errorHandler);

export default app;
