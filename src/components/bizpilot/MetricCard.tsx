type MetricCardProps = {
  label: string;
  value: string;
  tone?: "income" | "expense" | "neutral";
};

export const MetricCard = ({ label, value, tone = "neutral" }: MetricCardProps) => {
  const toneClass =
    tone === "income" ? "text-[#16A34A]" : tone === "expense" ? "text-[#DC2626]" : "text-[#1A1A1A]";

  return (
    <div className="rounded-xl bg-white p-3 shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#6B7280]">{label}</p>
      <p className={`mt-2 text-lg font-bold md:text-2xl ${toneClass}`}>{value}</p>
    </div>
  );
};
