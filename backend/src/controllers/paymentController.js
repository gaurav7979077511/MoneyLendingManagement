import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { getLoanFinancials } from '../services/loanMetricsService.js';
import { failure, success } from '../utils/response.js';

const paymentSchema = z.object({
  loanId: z.string().uuid(),
  amountPaid: z.number().positive(),
  paymentDate: z.string().optional(),
});

export async function createPayment(req, res, next) {
  try {
    const payload = paymentSchema.parse(req.body);
    const loan = await prisma.loan.findFirst({ where: { id: payload.loanId, lenderId: req.user.sub } });
    if (!loan) return failure(res, 'Loan not found', 404);

    const payment = await prisma.payment.create({
      data: {
        loanId: payload.loanId,
        amountPaid: payload.amountPaid,
        paymentDate: payload.paymentDate ? new Date(payload.paymentDate) : new Date(),
      },
    });

    const totals = await getLoanFinancials(loan);
    return success(res, { payment, ...totals }, 201);
  } catch (error) {
    return next(error);
  }
}

export async function getPayments(req, res, next) {
  try {
    const payments = await prisma.payment.findMany({
      where: { loan: { lenderId: req.user.sub } },
      include: { loan: { include: { borrower: true } } },
      orderBy: { paymentDate: 'desc' },
    });
    return success(res, payments);
  } catch (error) {
    return next(error);
  }
}
