export function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#E5E7EB] bg-white p-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#6B7280]">{label}</p>
      <p className="mt-2 text-lg font-bold text-[#1A1A1A] sm:text-xl">{value}</p>
    </div>
  );
}
