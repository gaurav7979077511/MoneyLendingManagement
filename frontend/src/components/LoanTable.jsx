export default function LoanTable({ loans }) {
  return (
    <section className="glass-card overflow-x-auto p-5" aria-label="Loan table">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-[#6B7280]">
            <th className="pb-3">Borrower</th>
            <th className="pb-3">Loan Amount</th>
            <th className="pb-3">Interest</th>
            <th className="pb-3">Paid</th>
            <th className="pb-3">Balance</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id} className="border-t border-[#E5E7EB]">
              <td className="py-3">{loan.borrower?.name}</td>
              <td>₹{Number(loan.principalAmount).toLocaleString()}</td>
              <td>₹{Number(loan.totalInterestAccrued || 0).toLocaleString()}</td>
              <td>₹{Number(loan.totalPaid || 0).toLocaleString()}</td>
              <td>₹{Number(loan.remainingBalance || 0).toLocaleString()}</td>
              <td>
                <span className="rounded-full bg-brand/10 px-2 py-1 text-xs text-brand">{loan.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
