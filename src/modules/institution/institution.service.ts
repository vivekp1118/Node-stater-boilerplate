import { FilterQuery } from 'mongoose';
import { Institution, IInstitutionDocument } from './institution.model';
import { ICreateInstitution, IInstitution } from './interfaces/InstitutionInterface';
import ApiError, { ApiError_BadRequest, ApiError_NotFound } from '../../utils/ApiError';

export const createInstitution = async (payload: ICreateInstitution): Promise<IInstitution> => {
    const name = payload.name?.trim();
    if (!name) {
        throw ApiError_BadRequest('Institution name is required');
    }

    const exists = await Institution.findOne({ name } as FilterQuery<IInstitutionDocument>).lean();
    if (exists) {
        throw new ApiError(409, 'Institution with this name already exists');
    }

    const created = await Institution.create({ name });
    return created.toObject();
};

export const findInstitutions = async (): Promise<IInstitution[]> => {
    const items = await Institution.find().sort({ created_at: -1 }).lean();
    return items as unknown as IInstitution[];
};

export const getInstitution = async (id: string): Promise<IInstitution> => {
    const item = await Institution.findOne({ id }).lean();
    if (!item) throw ApiError_NotFound('Institution not found');
    return item as unknown as IInstitution;
};

export const updateInstitution = async (id: string, payload: Partial<ICreateInstitution>): Promise<IInstitution> => {
    const updates: Partial<ICreateInstitution> = {};
    if (payload.name !== undefined) {
        const trimmed = payload.name.trim();
        if (!trimmed) throw ApiError_BadRequest('Institution name cannot be empty');
        const exists = await Institution.findOne({ name: trimmed, id: { $ne: id } }).lean();
        if (exists) throw new ApiError(409, 'Institution with this name already exists');
        updates.name = trimmed;
    }

    const updated = await Institution.findOneAndUpdate(
        { id },
        { $set: updates },
        { new: true, runValidators: true }
    ).lean();

    if (!updated) throw ApiError_NotFound('Institution not found');
    return updated as unknown as IInstitution;
};

export const deleteInstitution = async (id: string): Promise<{ id: string }> => {
    const deleted = await Institution.findOneAndDelete({ id }).lean();
    if (!deleted) throw ApiError_NotFound('Institution not found');
    return { id };
};



