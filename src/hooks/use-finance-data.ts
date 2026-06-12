import { useMemo } from "react";

import { calculateSummary, deduplicateTransactions } from "@/lib/finance";
import { mockTransactions } from "@/lib/mockData";

export function useFinanceData() {
  return useMemo(() => {
    const deduped = deduplicateTransactions(mockTransactions);
    const summary = calculateSummary(deduped.clean);
    const rawIncome = mockTransactions
      .filter((transaction) => transaction.type === "credit")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    return { ...deduped, rawIncome, summary };
  }, []);
}
