export default class ApiError extends Error {
    statusCode: number;
    data?: any;

    constructor(statusCode: number, message: string, data?: any) {
        super(message);
        this.statusCode = statusCode;
        this.data = data;

        Error.captureStackTrace(this, this.constructor);
    }
}

// Helper functions
export const ApiError_NotFound = (message = 'Resource not found', data?: any) =>
    new ApiError(404, message, data);

export const ApiError_Unauthorized = (message = 'Unauthorized', data?: any) =>
    new ApiError(401, message, data);

export const ApiError_Forbidden = (message = 'Forbidden', data?: any) =>
    new ApiError(403, message, data);

export const ApiError_BadRequest = (message = 'Bad request', data?: any) =>
    new ApiError(400, message, data);

export const ApiError_Internal = (message = 'Internal server error', data?: any) =>
    new ApiError(500, message, data);
