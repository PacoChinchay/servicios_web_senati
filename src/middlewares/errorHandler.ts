import { Request, Response, NextFunction } from "express";
import { isCelebrateError } from "celebrate";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (isCelebrateError(err)) {
    const detail = err.details.get("body") || err.details.get("params") || err.details.get("query");
    res.status(400).json({
      status: "error",
      statusCode: 400,
      message: detail?.message ?? "Validation error",
    });
    return;
  }

  const status = err.status ?? 500;
  const message = err.message ?? "Internal server error";
  res.status(status).json({ status: "error", statusCode: status, message });
}
