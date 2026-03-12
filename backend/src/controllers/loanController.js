import { LoanStatus } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { getLoanFinancials, detectOverdueLoan } from '../services/loanMetricsService.js';
import { failure, success } from '../utils/response.js';

const loanSchema = z.object({
  borrowerId: z.string().uuid(),
  principalAmount: z.number().positive(),
  interestRatePercent: z.number().positive(),
  startDate: z.string(),
  dueDate: z.string().optional(),
});

export async function createLoan(req, res, next) {
  try {
    const payload = loanSchema.parse(req.body);
    const loan = await prisma.loan.create({
      data: {
        ...payload,
        lenderId: req.user.sub,
        startDate: new Date(payload.startDate),
        dueDate: payload.dueDate ? new Date(payload.dueDate) : null,
      },
    });

    return success(res, loan, 201);
  } catch (error) {
    return next(error);
  }
}

export async function getLoans(req, res, next) {
  try {
    const loans = await prisma.loan.findMany({
      where: { lenderId: req.user.sub },
      include: { borrower: true },
      orderBy: { createdAt: 'desc' },
    });

    const enriched = await Promise.all(
      loans.map(async (loan) => {
        const financials = await getLoanFinancials(loan);
        const overdue = detectOverdueLoan(loan);
        const status = overdue ? LoanStatus.OVERDUE : loan.status;
        return { ...loan, status, ...financials };
      }),
    );

    return success(res, enriched);
  } catch (error) {
    return next(error);
  }
}

export async function getLoanById(req, res, next) {
  try {
    const loan = await prisma.loan.findFirst({
      where: { id: req.params.id, lenderId: req.user.sub },
      include: { borrower: true, payments: true },
    });

    if (!loan) return failure(res, 'Loan not found', 404);
    const financials = await getLoanFinancials(loan);
    return success(res, { ...loan, ...financials });
  } catch (error) {
    return next(error);
  }
}
