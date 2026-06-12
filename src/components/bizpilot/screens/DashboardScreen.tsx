import { Bell, Info, TrendingUp } from "lucide-react";

import { DashboardLayout } from "@/components/bizpilot/DashboardLayout";
import { SummaryCard } from "@/components/bizpilot/SummaryCard";
import { Button } from "@/components/ui/button";
import { useFinanceData } from "@/hooks/use-finance-data";
import { expenseLabels } from "@/lib/bizpilotConfig";
import type { AppScreen } from "@/lib/bizpilotTypes";
import { formatNaira } from "@/lib/finance";
import { merchantProfile } from "@/lib/mockData";

export function DashboardScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  const { rawIncome, removed, summary } = useFinanceData();
  const maxExpense = Math.max(...Object.values(summary.byCategory));
  const expenseOrder = ["Wholesale", "Rent", "Generator fuel", "Market levy", "Airtime & data"];

  return (
    <DashboardLayout active="dashboard" onNavigate={onNavigate}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[#6B7280]">{merchantProfile.businessName}</p>
            <h1 className="text-2xl font-bold">Good morning, Amaka</h1>
          </div>
          <Button className="rounded-full" size="icon" variant="outline">
            <Bell className="size-4" />
          </Button>
        </div>
        <section className="rounded-md bg-[#0A6E3F] p-5 text-white shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-white/75">This week's real profit</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <p className="text-4xl font-bold sm:text-5xl">{formatNaira(summary.netProfit)}</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
              <TrendingUp className="size-4" />
              +12% vs last week
            </span>
          </div>
        </section>
        <div className="grid grid-cols-3 gap-3">
          <SummaryCard label="Total income" value={formatNaira(summary.totalIncome)} />
          <SummaryCard label="Total expenses" value={formatNaira(summary.totalExpenses)} />
          <SummaryCard label="Accounts linked" value="4" />
        </div>
        <div className="rounded-md bg-amber-100 p-4 text-amber-950">
          <div className="flex gap-3">
            <Info className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm font-semibold">
              We removed {removed.length} internal transfer ({formatNaira(rawIncome - summary.totalIncome)}) from your totals
            </p>
          </div>
        </div>
        <section className="space-y-4">
          <h2 className="text-lg font-bold">Expense breakdown</h2>
          <div className="space-y-3">
            {expenseOrder.map((category) => (
              <div className="space-y-2" key={category}>
                <div className="flex items-center justify-between text-sm">
                  <span>{expenseLabels[category]}</span>
                  <span className="font-semibold">{formatNaira(summary.byCategory[category])}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#E5E7EB]">
                  <div className="h-full rounded-full bg-[#0A6E3F]" style={{ width: `${(summary.byCategory[category] / maxExpense) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
