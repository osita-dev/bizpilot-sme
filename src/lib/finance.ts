import type { Transaction } from "./mockData";

export type Summary = {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  byCategory: Record<string, number>;
};

export type InternalTransfer = {
  outgoing: Transaction;
  incoming: Transaction;
  amount: number;
  day: Transaction["day"];
};

export type CleanedTransaction = Transaction & {
  status?: "INTERNAL_TRANSFER";
  category?: string;
};

export type { Transaction };

export const formatNaira = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export function categorizeExpense(transaction: Transaction) {
  const text = transaction.description.toLowerCase();

  if (["dangote", "supplier", "wholesale"].some((keyword) => text.includes(keyword))) {
    return "Wholesale";
  }

  if (["fuel", "generator", "petrol"].some((keyword) => text.includes(keyword))) {
    return "Generator fuel";
  }

  if (["rent", "shop", "alhaji"].some((keyword) => text.includes(keyword))) {
    return "Rent";
  }

  if (["levy", "market"].some((keyword) => text.includes(keyword))) {
    return "Market levy";
  }

  if (["airtime", "data", "recharge"].some((keyword) => text.includes(keyword))) {
    return "Airtime & data";
  }

  return "Other";
}

export function deduplicateTransactions(transactions: Transaction[]) {
  const matched = new Set<string>();
  const removed: InternalTransfer[] = [];

  transactions.forEach((outgoing) => {
    if (outgoing.type !== "debit" || matched.has(outgoing.id)) {
      return;
    }

    const incoming = transactions.find(
      (candidate) =>
        candidate.type === "credit" &&
        !matched.has(candidate.id) &&
        candidate.amount === outgoing.amount &&
        candidate.day === outgoing.day &&
        candidate.account !== outgoing.account,
    );

    if (incoming) {
      matched.add(outgoing.id);
      matched.add(incoming.id);
      removed.push({ outgoing, incoming, amount: outgoing.amount, day: outgoing.day });
    }
  });

  const clean = transactions
    .filter((transaction) => !matched.has(transaction.id))
    .map((transaction) => ({
      ...transaction,
      category: transaction.type === "debit" ? categorizeExpense(transaction) : undefined,
    }));

  return { clean, removed };
}

export function calculateSummary(cleanTransactions: CleanedTransaction[]) {
  const byCategory: Record<string, number> = {};
  const byAccount: Record<string, number> = {};

  const totalIncome = cleanTransactions
    .filter((transaction) => transaction.type === "credit")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = cleanTransactions
    .filter((transaction) => transaction.type === "debit")
    .reduce((sum, transaction) => {
      const category = transaction.category ?? categorizeExpense(transaction);
      byCategory[category] = (byCategory[category] ?? 0) + transaction.amount;
      byAccount[transaction.account] = (byAccount[transaction.account] ?? 0) + transaction.amount;
      return sum + transaction.amount;
    }, 0);

  return {
    totalIncome,
    totalExpenses,
    netProfit: totalIncome - totalExpenses,
    byCategory,
    byAccount,
  };
}

export function buildBizPilotSystemPrompt(cleanTransactions: CleanedTransaction[]) {
  return `You are BizPilot, a friendly financial assistant for Nigerian small business owners. 
You have access to the merchant's transaction data below. 
Answer questions about their finances in plain, simple language. 
If they write in Nigerian Pidgin, respond in Pidgin. 
If they write in English, respond in English. 
Be warm, direct, and specific. Use Naira (₦) for all amounts. 
Never use accounting jargon. Talk like a smart friend who knows numbers.

MERCHANT DATA:
Name: Amaka's Provisions Store
This week's transactions: ${JSON.stringify(cleanTransactions)}
Net profit this week: ₦162,300
Total income: ₦206,000  
Total expenses: ₦43,700
Internal transfers removed: 1 (₦45,000)
Top expense: Dangote wholesale supplier (₦18,000)

Answer the user's question using only this data.`;
}

export function getMockBizPilotResponse(question: string) {
  const normalized = question.toLowerCase();
  const isPidgin = /\b(wetin|dey|abi|fit|una|abeg)\b|how much i|i make|my money/.test(normalized);

  if (normalized.includes("restock") || normalized.includes("afford")) {
    return isPidgin
      ? "Yes, you fit restock small-small. You made ₦162,300 profit this week, and your biggest stock payment na ₦18,000 to Dangote wholesale supplier. Just keep enough cash for rent and fuel."
      : "Yes, you can afford to restock carefully. You made ₦162,300 profit this week, and your biggest stock payment was ₦18,000 to Dangote wholesale supplier.";
  }

  if (normalized.includes("going") || normalized.includes("expense") || normalized.includes("spend")) {
    return isPidgin
      ? "Your money mostly go wholesale stock: ₦18,000. Rent follow with ₦15,000, then market levy ₦5,000, generator fuel ₦3,500, and airtime/data ₦2,200."
      : "Most of your money went to wholesale stock at ₦18,000. Rent was ₦15,000, market levy ₦5,000, generator fuel ₦3,500, and airtime/data ₦2,200.";
  }

  return isPidgin
    ? "Amaka, you make ₦206,000 real income this week. After ₦43,700 expenses, your real profit na ₦162,300. I also remove that ₦45,000 OPay to Moniepoint transfer so e no count twice."
    : "Amaka, your real income this week was ₦206,000. After ₦43,700 in expenses, your real profit is ₦162,300. I removed the ₦45,000 OPay to Moniepoint transfer so it was not counted twice.";
}
