import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import multer from "multer";
import { ApiError } from "../utils/ApiError";
import { logger } from "../utils/logger";
import { env } from "../config/env";

function mapPrismaError(err: Prisma.PrismaClientKnownRequestError): ApiError {
  switch (err.code) {
    case "P2002":
      return ApiError.conflict("A record with this value already exists", {
        target: err.meta?.target,
      });
    case "P2025":
      return ApiError.notFound("Record not found");
    case "P2003":
      return ApiError.badRequest("Invalid reference to a related record", { field: err.meta?.field_name });
    default:
      return ApiError.internal("Database error");
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorMiddleware(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  let apiError: ApiError;

  if (err instanceof ApiError) {
    apiError = err;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    apiError = mapPrismaError(err);
  } else if (err instanceof multer.MulterError) {
    apiError = ApiError.badRequest(`Upload error: ${err.message}`);
  } else if (err instanceof Error) {
    apiError = ApiError.internal(env.NODE_ENV === "development" ? err.message : "Internal server error");
  } else {
    apiError = ApiError.internal("Internal server error");
  }

  if (apiError.statusCode >= 500) {
    logger.error(`${req.method} ${req.originalUrl} ->`, err);
  } else {
    logger.warn(`${req.method} ${req.originalUrl} -> ${apiError.statusCode} ${apiError.message}`);
  }

  res.status(apiError.statusCode).json({
    success: false,
    message: apiError.message,
    ...(apiError.details ? { errors: apiError.details } : {}),
    ...(env.NODE_ENV === "development" && err instanceof Error ? { stack: err.stack } : {}),
  });
}
