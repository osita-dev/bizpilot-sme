export type TransactionType = "credit" | "debit";

export type Transaction = {
  id: string;
  account: "OPay Wallet" | "Moniepoint Business Account" | "GTBank Account" | "PalmPay Wallet";
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri";
  amount: number;
  type: TransactionType;
  sourceType?: "customer" | "transfer" | "expense" | "other";
  description: string;
};

export const merchantProfile = {
  businessName: "Amaka's Provisions Store, Lagos",
  ownerName: "Amaka",
};

export const mockTransactions: Transaction[] = [
  {
    id: "opay-1",
    account: "OPay Wallet",
    day: "Mon",
    amount: 45000,
    type: "credit",
    description: "customer payment - transfer from Chioma",
  },
  {
    id: "opay-2",
    account: "OPay Wallet",
    day: "Mon",
    amount: 45000,
    type: "debit",
    description: "sent to Moniepoint - INTERNAL TRANSFER",
  },
  {
    id: "opay-3",
    account: "OPay Wallet",
    day: "Tue",
    amount: 23000,
    type: "credit",
    description: "customer payment - Seun Adeyemi",
  },
  {
    id: "opay-4",
    account: "OPay Wallet",
    day: "Wed",
    amount: 12000,
    type: "credit",
    description: "customer payment - anonymous transfer",
  },
  {
    id: "opay-5",
    account: "OPay Wallet",
    day: "Thu",
    amount: 8500,
    type: "credit",
    description: "customer payment - Mrs Eze",
  },
  {
    id: "moniepoint-1",
    account: "Moniepoint Business Account",
    day: "Mon",
    amount: 45000,
    type: "credit",
    description: "received from OPay - INTERNAL TRANSFER",
  },
  {
    id: "moniepoint-2",
    account: "Moniepoint Business Account",
    day: "Tue",
    amount: 18000,
    type: "debit",
    description: "Dangote wholesale supplier",
  },
  {
    id: "moniepoint-3",
    account: "Moniepoint Business Account",
    day: "Wed",
    amount: 3500,
    type: "debit",
    description: "generator fuel - Mobil station",
  },
  {
    id: "moniepoint-4",
    account: "Moniepoint Business Account",
    day: "Thu",
    amount: 67000,
    type: "credit",
    description: "customer POS payment",
  },
  {
    id: "moniepoint-5",
    account: "Moniepoint Business Account",
    day: "Fri",
    amount: 5000,
    type: "debit",
    description: "market space levy",
  },
  {
    id: "gtbank-1",
    account: "GTBank Account",
    day: "Wed",
    amount: 15000,
    type: "debit",
    description: "shop rent - Alhaji Musa",
  },
  {
    id: "gtbank-2",
    account: "GTBank Account",
    day: "Thu",
    amount: 30000,
    type: "credit",
    description: "customer bank transfer",
  },
  {
    id: "palmpay-1",
    account: "PalmPay Wallet",
    day: "Tue",
    amount: 11000,
    type: "credit",
    description: "customer payment",
  },
  {
    id: "palmpay-2",
    account: "PalmPay Wallet",
    day: "Wed",
    amount: 2200,
    type: "debit",
    description: "airtime and data recharge",
  },
  {
    id: "palmpay-3",
    account: "PalmPay Wallet",
    day: "Thu",
    amount: 9500,
    type: "credit",
    description: "customer payment",
  },
];

export const accountOptions = [
  "OPay",
  "Moniepoint",
  "PalmPay",
  "Palmpay",
  "GTBank",
  "Access Bank",
  "First Bank",
  "Zenith Bank",
  "UBA",
  "Kuda",
  "Wema Bank",
  "Carbon",
  "Fairmoney",
  "VFD Bank",
  "Sterling Bank",
  "Polaris Bank",
  "Fidelity Bank",
  "FCMB",
  "Union Bank",
  "Stanbic IBTC",
  "Keystone Bank",
  "Providus Bank",
  "Jaiz Bank",
];
