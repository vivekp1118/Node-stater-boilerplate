import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import ApiError from '../utils/ApiError';

const formatZodError = (issues: ZodError['issues']): string => {
    const errorMap: Record<string, string> = {};
    issues.forEach((issue) => {
        const key = issue.path.length ? issue.path.join('.') : 'root';
        errorMap[key] = issue.message;
    });

    return Object.entries(errorMap)
        .map(([key, message]) => `${key}: ${message}`)
        .join(',\n');
};

export const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: 'Validation Error',
            errors: formatZodError(err.issues)
        });
    }

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            statusCode: err.statusCode,
            message: err.message,
            ...(err.data && { data: err.data })
        });
    }

    console.error(err);

    res.status(500).json({
        success: false,
        statusCode: 500,
        message: 'Internal Server Error'
    });
};
