import type { Transaction } from "@/types/bizpilot";
import { formatNaira } from "@/lib/finance";

type TransactionRowProps = {
  transaction: Transaction;
  internal?: boolean;
};

export const accountInitial = (account: string) => account.charAt(0);

export const TransactionRow = ({ transaction, internal = false }: TransactionRowProps) => (
  <div className={`rounded-xl bg-white p-4 shadow-sm ${internal ? "opacity-70" : ""}`}>
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E8F5EE] font-bold text-[#0A6E3F]">
          {accountInitial(transaction.account)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{transaction.description}</p>
          <p className="text-xs text-[#6B7280]">
            {transaction.day} - {transaction.account}
          </p>
          {internal && <p className="mt-1 text-xs font-semibold text-[#6B7280]">Excluded from totals</p>}
        </div>
      </div>
      <p
        className={`shrink-0 font-bold ${
          internal ? "text-[#6B7280]" : transaction.amount > 0 ? "text-[#16A34A]" : "text-[#DC2626]"
        }`}
      >
        {transaction.amount > 0 ? "+" : "-"}
        {formatNaira(Math.abs(transaction.amount))}
      </p>
    </div>
  </div>
);
