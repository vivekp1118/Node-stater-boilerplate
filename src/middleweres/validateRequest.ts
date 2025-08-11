
import { Request, Response, NextFunction } from 'express';
import { ZodTypeAny } from 'zod';

export const validateRequest = (schema: {
    body?: ZodTypeAny;
    params?: ZodTypeAny;
    query?: ZodTypeAny;
}) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (schema.body) schema.body.parse(req.body);
            if (schema.params) schema.params.parse(req.params);
            if (schema.query) schema.query.parse(req.query);
            next();
        } catch (err) {
            next(err);
        }
    };
};
