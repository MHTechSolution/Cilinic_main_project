import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

/**
 * Validates req.{body,query,params} against a Zod schema shaped like
 * z.object({ body: ..., query: ..., params: ... }). Only the keys present
 * in the schema are validated; the parsed (and coerced/defaulted) values
 * are written back onto req so controllers get clean, typed data.
 */
export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      }) as { body?: unknown; query?: unknown; params?: unknown };

      if (parsed.body !== undefined) req.body = parsed.body;
      if (parsed.query !== undefined) req.query = parsed.query as never;
      if (parsed.params !== undefined) req.params = parsed.params as never;

      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const details = err.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        }));
        next(ApiError.badRequest("Validation failed", details));
        return;
      }
      next(err);
    }
  };
}
