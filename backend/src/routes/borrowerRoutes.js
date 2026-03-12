import { Router } from 'express';
import { createBorrower, getBorrowerById, getBorrowers } from '../controllers/borrowerController.js';

const router = Router();

router.post('/', createBorrower);
router.get('/', getBorrowers);
router.get('/:id', getBorrowerById);

export default router;
