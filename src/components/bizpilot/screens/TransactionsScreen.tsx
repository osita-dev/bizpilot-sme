import { useState } from "react";

import { DashboardLayout } from "@/components/bizpilot/DashboardLayout";
import { TransactionItem } from "@/components/bizpilot/TransactionItem";
import { useFinanceData } from "@/hooks/use-finance-data";
import type { AppScreen, TransactionFilter } from "@/lib/bizpilotTypes";
import { cn } from "@/lib/utils";

export function TransactionsScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  const { clean, removed } = useFinanceData();
  const [filter, setFilter] = useState<TransactionFilter>("All");
  const internal = removed.flatMap((transfer) => [
    { ...transfer.outgoing, status: "INTERNAL_TRANSFER" as const },
    { ...transfer.incoming, status: "INTERNAL_TRANSFER" as const },
  ]);
  const visibleClean = clean.filter((transaction) => {
    if (filter === "Income") return transaction.type === "credit";
    if (filter === "Expenses") return transaction.type === "debit";
    if (filter === "Internal") return false;
    return true;
  });
  const showInternal = filter === "All" || filter === "Internal";

  return (
    <DashboardLayout active="transactions" onNavigate={onNavigate}>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-sm text-[#6B7280]">All accounts in one clean feed.</p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {(["All", "Income", "Expenses", "Internal"] as TransactionFilter[]).map((tab) => (
            <button
              className={cn(
                "h-10 rounded-md border text-xs font-semibold",
                filter === tab ? "border-[#0A6E3F] bg-[#E8F5EE] text-[#0A6E3F]" : "border-[#E5E7EB] bg-white text-[#6B7280]",
              )}
              key={tab}
              onClick={() => setFilter(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {visibleClean.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
        {showInternal && (
          <section className="space-y-3 pt-2">
            <h2 className="text-sm font-bold text-[#6B7280]">Internal transfers (not counted)</h2>
            {internal.map((transaction) => (
              <TransactionItem internal key={transaction.id} transaction={transaction} />
            ))}
          </section>
        )}
      </div>
    </DashboardLayout>
  );
}
