import { Request, Response, NextFunction } from "express";
import { z } from "zod"; 

export const validate = (schema: z.ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {
            return next({
                statusCode: 400,
                message: "Data tidak valid",
                errors: z.treeifyError(error) 
            });
        }
        next(error);
    }
}