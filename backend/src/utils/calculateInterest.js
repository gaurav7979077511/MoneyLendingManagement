const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Calculates daily accrued simple interest based on monthly rate.
 */
export function calculateInterest(principal, monthlyRate, startDate, currentDate = new Date()) {
  const principalValue = Number(principal);
  const monthlyRateValue = Number(monthlyRate);

  if (!Number.isFinite(principalValue) || !Number.isFinite(monthlyRateValue)) {
    throw new Error('Invalid principal or monthlyRate');
  }

  const start = new Date(startDate);
  const current = new Date(currentDate);
  const diffInMs = Math.max(current.getTime() - start.getTime(), 0);
  const numberOfDays = Math.floor(diffInMs / MS_PER_DAY);

  const monthlyInterest = (principalValue * monthlyRateValue) / 100;
  const dailyInterest = monthlyInterest / 30;
  const totalInterest = Number((dailyInterest * numberOfDays).toFixed(2));
  const totalPayable = Number((principalValue + totalInterest).toFixed(2));

  return {
    numberOfDays,
    monthlyInterest: Number(monthlyInterest.toFixed(2)),
    dailyInterest: Number(dailyInterest.toFixed(2)),
    totalInterest,
    totalPayable,
  };
}
