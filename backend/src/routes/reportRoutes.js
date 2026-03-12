import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { success } from '../utils/response.js';

const router = Router();

router.get('/daily', async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const [payments, loans] = await Promise.all([
      prisma.payment.findMany({ where: { paymentDate: { gte: start } } }),
      prisma.loan.findMany({ where: { createdAt: { gte: start }, lenderId: req.user.sub } }),
    ]);

    return success(res, { loansCreated: loans.length, paymentsReceived: payments.length });
  } catch (error) {
    return next(error);
  }
});

router.get('/monthly', async (req, res, next) => {
  try {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);

    const [loanCount, paymentCount] = await Promise.all([
      prisma.loan.count({ where: { lenderId: req.user.sub, createdAt: { gte: start } } }),
      prisma.payment.count({ where: { paymentDate: { gte: start }, loan: { lenderId: req.user.sub } } }),
    ]);

    return success(res, { loanCount, paymentCount });
  } catch (error) {
    return next(error);
  }
});

export default router;
