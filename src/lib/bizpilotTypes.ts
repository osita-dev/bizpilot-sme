export type AppScreen =
  | "splash"
  | "welcome"
  | "phone"
  | "otp"
  | "accounts"
  | "connecting"
  | "dashboard"
  | "transactions"
  | "assistant"
  | "profile";

export type TransactionFilter = "All" | "Income" | "Expenses" | "Internal";

export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
};
