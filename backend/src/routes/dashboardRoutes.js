import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { success } from '../utils/response.js';

const router = Router();

router.get('/summary', async (req, res, next) => {
  try {
    const [loans, payments] = await Promise.all([
      prisma.loan.findMany({ where: { lenderId: req.user.sub } }),
      prisma.payment.findMany({ where: { loan: { lenderId: req.user.sub } } }),
    ]);

    const totalMoneyLent = loans.reduce((sum, loan) => sum + Number(loan.principalAmount), 0);
    const totalRepaymentsReceived = payments.reduce((sum, p) => sum + Number(p.amountPaid), 0);
    const activeLoans = loans.filter((loan) => loan.status === 'ACTIVE').length;
    const closedLoans = loans.filter((loan) => loan.status === 'CLOSED').length;

    return success(res, {
      totalMoneyLent,
      totalRepaymentsReceived,
      activeLoans,
      closedLoans,
      totalInterestEarned: Number((totalRepaymentsReceived - totalMoneyLent).toFixed(2)),
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
