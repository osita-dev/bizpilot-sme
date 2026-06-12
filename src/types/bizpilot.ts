import type { LucideIcon } from "lucide-react";

export type AppScreen =
  | "splash"
  | "welcome"
  | "phone"
  | "otp"
  | "linkAccounts"
  | "connecting"
  | "app";

export type AppSection = "dashboard" | "transactions" | "ask" | "profile";

export type TransactionFilter = "All" | "Income" | "Expenses" | "Internal";

export type Transaction = {
  id: string;
  account: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri";
  amount: number;
  description: string;
  sourceType: "customer" | "expense" | "transfer";
};

export type RemovedTransfer = {
  debit: Transaction;
  credit: Transaction;
  amount: number;
  day: Transaction["day"];
};

export type CleanedTransactions = {
  clean: Transaction[];
  removed: RemovedTransfer[];
};

export type Summary = {
  rawIncome: number;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  byCategory: Record<string, number>;
  byAccount: Record<string, number>;
};

export type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export type NavItem = {
  section: AppSection;
  label: string;
  icon: LucideIcon;
};
