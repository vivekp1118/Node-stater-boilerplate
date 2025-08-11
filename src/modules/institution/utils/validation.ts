import { z } from 'zod';

export const createInstitutionValidation = {
    body: z.object({
        name: z
            .string({ required_error: 'Name is required' })
            .trim()
            .min(1, 'Name is required')
            .max(255, 'Name cannot exceed 255 characters'),
    }),
};

export const updateInstitutionValidation = {
    params: z.object({
        id: z.string().uuid('Invalid institution id'),
    }),
    body: z.object({
        name: z
            .string()
            .trim()
            .min(1, 'Name is required')
            .max(255, 'Name cannot exceed 255 characters')
            .optional(),
    }),
};

export const institutionIdParamValidation = {
    params: z.object({
        id: z.string().uuid('Invalid institution id'),
    }),
};

import { z } from 'zod';

export const createInstitutionValidation = {
    body: z.object({
        name: z
            .string({ required_error: 'Name is required' })
            .trim()
            .min(1, 'Name is required')
            .max(255, 'Name cannot exceed 255 characters'),
    }),
};

export const updateInstitutionValidation = {
    params: z.object({
        id: z.string().uuid('Invalid institution id'),
    }),
    body: z.object({
        name: z
            .string()
            .trim()
            .min(1, 'Name is required')
            .max(255, 'Name cannot exceed 255 characters')
            .optional(),
    }),
};

export const idParamValidation = {
    params: z.object({
        id: z.string().uuid('Invalid institution id'),
    }),
};


