export default function SummaryCard({ title, value, accent = 'text-brand' }) {
  return (
    <article className="glass-card p-5">
      <p className="text-sm text-[#6B7280]">{title}</p>
      <h3 className={`mt-3 text-2xl font-semibold ${accent}`}>{value}</h3>
    </article>
  );
}
