import type { Summary, Transaction } from "@/types/bizpilot";
import { formatNaira } from "@/lib/finance";

const pidginHints = /\b(wetin|abi|dey|fit|make|i make|how much i|where my|na|wahala)\b/i;

export const buildBizPilotPrompt = (
  transactions: Transaction[],
  summary: Summary,
  userMessage: string,
) => `You are BizPilot, a friendly financial assistant for Nigerian small business owners.
You have access to the merchant's transaction data below.
Answer questions about their finances in plain, simple language.
If they write in Nigerian Pidgin, respond in Pidgin.
If they write in English, respond in English.
Be warm, direct, and specific. Use Naira (₦) for all amounts.
Never use accounting jargon. Talk like a smart friend who knows numbers.

MERCHANT DATA:
Name: Amaka's Provisions Store
This week's transactions: ${JSON.stringify(transactions)}
Net profit this week: ${formatNaira(summary.netProfit)}
Total income: ${formatNaira(summary.totalIncome)}
Total expenses: ${formatNaira(summary.totalExpenses)}
Internal transfers removed: 1 (₦45,000)
Top expense: Dangote wholesale supplier (₦18,000)

Answer the user's question using only this data.

User message: ${userMessage}`;

export const askBizPilot = async (
  message: string,
  transactions: Transaction[],
  summary: Summary,
) => {
  buildBizPilotPrompt(transactions, summary, message);

  await new Promise((resolve) => {
    window.setTimeout(resolve, 900);
  });

  const lower = message.toLowerCase();
  const pidgin = pidginHints.test(lower);
  const topExpense = Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1])[0];

  if (lower.includes("restock") || lower.includes("afford")) {
    return pidgin
      ? `Yes, you fit restock small. Your real profit this week na ${formatNaira(summary.netProfit)}, after expenses of ${formatNaira(summary.totalExpenses)}. Keep rent and supplier money aside before you buy plenty stock.`
      : `Yes, you can restock carefully. Your real profit this week is ${formatNaira(summary.netProfit)} after ${formatNaira(summary.totalExpenses)} in expenses. Keep rent and supplier money aside before buying too much stock.`;
  }

  if (lower.includes("where") || lower.includes("going") || lower.includes("expense")) {
    const category = topExpense?.[0] ?? "Wholesale supplier";
    const amount = topExpense?.[1] ?? 18000;
    return pidgin
      ? `Your biggest money out na ${category}: ${formatNaira(amount)}. Total expenses this week na ${formatNaira(summary.totalExpenses)}.`
      : `Your biggest expense is ${category}: ${formatNaira(amount)}. Total expenses this week are ${formatNaira(summary.totalExpenses)}, mostly supplier, rent, fuel, levy, and airtime/data.`;
  }

  if (lower.includes("transfer") || lower.includes("duplicate") || lower.includes("remove")) {
    return pidgin
      ? `I remove one internal transfer: ${formatNaira(45000)} from OPay to Moniepoint. E no be new sales, na your own money wey move between accounts.`
      : `I removed one internal transfer: ${formatNaira(45000)} from OPay to Moniepoint. It was not new sales, just money moving between your own accounts.`;
  }

  return pidgin
    ? `You make ${formatNaira(summary.netProfit)} real profit this week. Your real income na ${formatNaira(summary.totalIncome)}, expenses na ${formatNaira(summary.totalExpenses)}. I no count the ${formatNaira(45000)} OPay to Moniepoint transfer as sales.`
    : `You made ${formatNaira(summary.netProfit)} in real profit this week. Your real income is ${formatNaira(summary.totalIncome)}, expenses are ${formatNaira(summary.totalExpenses)}, and I excluded the ${formatNaira(45000)} OPay to Moniepoint transfer from your totals.`;
};
