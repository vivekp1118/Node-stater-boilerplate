import { Response } from 'express';

export interface SendResponsePayload<T> {
    statusCode: number;
    success?: boolean;
    message?: string;
    data?: T;
    meta?: Record<string, unknown>;
}

export default function sendResponse<T>(
    res: Response,
    { statusCode, success = true, message = 'Success', data, meta }: SendResponsePayload<T>
) {
    return res.status(statusCode).json({
        success,
        statusCode,
        message,
        ...(data !== undefined && { data }),
        ...(meta && { meta })
    });
}


