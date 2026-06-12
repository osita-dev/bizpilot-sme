import { formatNaira } from "@/lib/finance";

type ExpenseBarProps = {
  label: string;
  amount: number;
  max: number;
};

export const ExpenseBar = ({ label, amount, max }: ExpenseBarProps) => (
  <div>
    <div className="flex justify-between gap-3 text-sm">
      <span className="font-medium">{label}</span>
      <span className="font-bold">{formatNaira(amount)}</span>
    </div>
    <div className="mt-2 h-2 rounded-full bg-[#EEF2F0]">
      <div className="h-2 rounded-full bg-[#0A6E3F]" style={{ width: `${Math.max(8, (amount / max) * 100)}%` }} />
    </div>
  </div>
);
