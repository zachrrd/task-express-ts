import { Request, Response, NextFunction } from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error.";
    
    
    const validationErrors = err.errors; 

    
    const responsePayload: any = {
        status: "error",
        message: message
    };

    if (validationErrors) {
        responsePayload.errors = validationErrors;
    }

    res.status(statusCode).json(responsePayload);
}