import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import type { IInstitution } from './interfaces/InstitutionInterface';

export interface IInstitutionDocument extends Omit<IInstitution, 'id'>, Document {
    id: string;
}

const institutionSchema = new Schema<IInstitutionDocument>({
    name: {
        type: String,
        required: [true, 'Institution name is required'],
        trim: true,
        lowercase: true,
        unique: true,
        maxlength: [255, 'Institution name cannot exceed 255 characters'],
        index: true,
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

export const Institution = mongoose.model<IInstitutionDocument>('Institution', institutionSchema);


