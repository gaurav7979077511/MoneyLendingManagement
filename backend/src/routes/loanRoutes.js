import { Router } from 'express';
import { createLoan, getLoanById, getLoans } from '../controllers/loanController.js';

const router = Router();

router.post('/', createLoan);
router.get('/', getLoans);
router.get('/:id', getLoanById);

export default router;
