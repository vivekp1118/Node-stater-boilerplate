import express from 'express';
import { validateRequest } from '../../middleweres/validateRequest';
import institutionController from './institution.controller';
import { createInstitutionValidation, institutionIdParamValidation, updateInstitutionValidation } from './utils/validation';

const router = express.Router();

router.post('/', validateRequest(createInstitutionValidation), institutionController.create);
router.get('/', institutionController.find);
router.get('/:id', validateRequest(institutionIdParamValidation), institutionController.get);
router.patch('/:id', validateRequest(updateInstitutionValidation), institutionController.update);
router.delete('/:id', validateRequest(institutionIdParamValidation), institutionController.remove);

export default router;


