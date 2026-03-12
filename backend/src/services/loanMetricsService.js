import { prisma } from '../config/prisma.js';
import { calculateInterest } from '../utils/calculateInterest.js';

export async function getLoanFinancials(loan) {
  const payments = await prisma.payment.findMany({ where: { loanId: loan.id } });
  const totalPaid = payments.reduce((sum, p) => sum + Number(p.amountPaid), 0);

  const { totalInterest, totalPayable } = calculateInterest(
    Number(loan.principalAmount),
    Number(loan.interestRatePercent),
    loan.startDate,
    new Date(),
  );

  return {
    totalPaid: Number(totalPaid.toFixed(2)),
    totalInterestAccrued: totalInterest,
    remainingBalance: Number((totalPayable - totalPaid).toFixed(2)),
  };
}

export function detectOverdueLoan(loan) {
  if (!loan.dueDate || loan.status !== 'ACTIVE') return false;
  return new Date() > new Date(loan.dueDate);
}

export function computeRiskScore({ outstandingBalance, overdueDays, repaymentConsistency }) {
  const overdueWeight = Math.min(overdueDays * 2, 40);
  const balanceWeight = Math.min(outstandingBalance / 1000, 30);
  const consistencyWeight = (100 - repaymentConsistency) * 0.3;
  return Math.max(1, Math.min(100, Math.round(30 + overdueWeight + balanceWeight + consistencyWeight)));
}
