import { celebrate, Joi, Segments } from "celebrate";

export const createProductValidation = celebrate({
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    description: Joi.string().max(500).optional(),
    price: Joi.number().positive().required(),
    stock: Joi.number().integer().min(0).optional(),
  }),
});

export const updateProductValidation = celebrate({
  [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().positive().required() }),
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    description: Joi.string().max(500).optional().allow(null, ""),
    price: Joi.number().positive().optional(),
    stock: Joi.number().integer().min(0).optional(),
  }).min(1),
});

export const idParamValidation = celebrate({
  [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().positive().required() }),
});

export const listProductValidation = celebrate({
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    size: Joi.number().integer().min(1).max(100).default(10),
  }),
});
