import { useEffect, useMemo, useState } from 'react';
import AccessibilityToolbar from '../components/AccessibilityToolbar';
import CollectionsChart from '../components/CollectionsChart';
import LoanTable from '../components/LoanTable';
import SummaryCard from '../components/SummaryCard';
import { useAccessibility } from '../context/AccessibilityContext';
import api from '../services/api';

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalMoneyLent: 0,
    totalRepaymentsReceived: 0,
    totalInterestEarned: 0,
    activeLoans: 0,
    closedLoans: 0,
  });
  const [loans, setLoans] = useState([]);
  const { immersiveMode, fontSize, lineSpacing, highContrast, focusMode, dyslexiaFont } = useAccessibility();

  useEffect(() => {
    async function load() {
      try {
        const [summaryRes, loansRes] = await Promise.all([api.get('/dashboard/summary'), api.get('/loans')]);
        setSummary(summaryRes.data.data);
        setLoans(loansRes.data.data);
      } catch {
        setLoans([]);
      }
    }
    load();
  }, []);

  const chartData = useMemo(
    () => loans.slice(0, 6).map((loan) => ({ name: loan.borrower?.name || 'Borrower', repaid: loan.totalPaid || 0 })),
    [loans],
  );

  return (
    <main
      className={`min-h-screen bg-gradient-to-br from-white via-[#F9FAFB] to-blue-50 p-6 ${highContrast ? 'immersive-high-contrast' : ''} ${
        dyslexiaFont ? 'font-dyslexic' : ''
      }`}
      style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing }}
    >
      <div className={`mx-auto max-w-7xl space-y-6 ${focusMode ? 'max-w-3xl' : ''}`}>
        <header className="glass-card p-6">
          <h1 className="text-2xl font-bold">Money Lending Management Dashboard</h1>
          <p className="text-[#6B7280]">Digital ledger for Sahukar operations with borrower and loan intelligence.</p>
        </header>

        <AccessibilityToolbar />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <SummaryCard title="Total money lent" value={`₹${summary.totalMoneyLent.toLocaleString()}`} />
          <SummaryCard title="Repayments received" value={`₹${summary.totalRepaymentsReceived.toLocaleString()}`} accent="text-emerald" />
          <SummaryCard title="Interest earned" value={`₹${summary.totalInterestEarned.toLocaleString()}`} accent="text-indigo" />
          <SummaryCard title="Active loans" value={summary.activeLoans} />
          <SummaryCard title="Closed loans" value={summary.closedLoans} accent="text-amber-500" />
        </section>

        {immersiveMode && (
          <section className="glass-card border-l-4 border-brand p-5" aria-live="polite">
            <h2 className="text-xl font-semibold">Immersive Reader Mode</h2>
            <p className="text-[#6B7280]">
              Accessibility settings are active for detailed financial reading and reduced cognitive load.
            </p>
          </section>
        )}

        <CollectionsChart rows={chartData} />
        <LoanTable loans={loans} />
      </div>
    </main>
  );
}
