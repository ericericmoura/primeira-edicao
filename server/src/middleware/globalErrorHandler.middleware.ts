import env from "@/config/env.js";
import { BadRequestException, ConflictException, ForbiddenException, NotImplementedException } from "@/exceptions/http.exceptions.js";
import type { Request, Response, NextFunction } from "express";

export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    var statusCode: number = 500;
    var message: string = "internal server error.";
    var stack: string = err.message;

    if (err instanceof ForbiddenException) {
        statusCode = 403;
        message = "forbidden.";
    }
    if (err instanceof BadRequestException) {
        statusCode = 400;
        message = "bad request.";
    }
    if (err instanceof ConflictException) {
        statusCode = 409;
        message = "conflict.";
    }
    if (err instanceof NotImplementedException) {
        statusCode = 500;
        message = "not implemented.";
    }
    res.status(statusCode).json({ message, ...(env.NODE_ENV === "DEVELOPMENT" && {stack}) });
}