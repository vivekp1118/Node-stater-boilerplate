import { Request, Response } from 'express';
import catchAsync from '../../utils/ctachAsync';
import sendResponse from '../../utils/sendResponse';
import { createInstitution, findInstitutions, getInstitution, updateInstitution, deleteInstitution } from './institution.service';

const create = catchAsync(async (req: Request, res: Response) => {
    const result = await createInstitution(req.body);
    return sendResponse(res, { statusCode: 201, message: 'Institution created', data: result });
});

const find = catchAsync(async (_req: Request, res: Response) => {
    const result = await findInstitutions();
    return sendResponse(res, { statusCode: 200, message: 'Institutions fetched', data: result });
});

const get = catchAsync(async (req: Request, res: Response) => {
    const result = await getInstitution(req.params.id);
    return sendResponse(res, { statusCode: 200, message: 'Institution fetched', data: result });
});

const update = catchAsync(async (req: Request, res: Response) => {
    const result = await updateInstitution(req.params.id, req.body);
    return sendResponse(res, { statusCode: 200, message: 'Institution updated', data: result });
});

const remove = catchAsync(async (req: Request, res: Response) => {
    const result = await deleteInstitution(req.params.id);
    return sendResponse(res, { statusCode: 200, message: 'Institution deleted', data: result });
});

export default { create, find, get, update, remove };


