import { accountTone } from "@/lib/bizpilotConfig";
import type { CleanedTransaction } from "@/lib/finance";
import { formatNaira } from "@/lib/finance";
import { cn } from "@/lib/utils";

type TransactionItemProps = {
  internal?: boolean;
  transaction: CleanedTransaction;
};

export function TransactionItem({ internal = false, transaction }: TransactionItemProps) {
  const isIncome = transaction.type === "credit";

  return (
    <article className={cn("flex gap-3 rounded-md border bg-white p-3", internal && "bg-[#F3F4F6] opacity-75")}>
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold", accountTone[transaction.account])}>
        {transaction.account.slice(0, 2).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{transaction.description}</p>
        <p className="text-xs text-[#6B7280]">
          {transaction.account} · {transaction.day}
        </p>
        {internal && <p className="mt-1 text-xs font-semibold text-[#6B7280]">ⓘ Excluded from totals</p>}
      </div>
      <p className={cn("text-sm font-bold", isIncome ? "text-[#16A34A]" : "text-[#DC2626]")}>
        {isIncome ? "+" : "-"}
        {formatNaira(transaction.amount)}
      </p>
    </article>
  );
}
