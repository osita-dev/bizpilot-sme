// Re-export everything from lib/finance to maintain backwards compatibility
export {
  formatNaira,
  categorizeExpense,
  deduplicateTransactions,
  calculateSummary,
  buildBizPilotSystemPrompt,
  getMockBizPilotResponse,
} from "../lib/finance";

export type {
  Summary,
  InternalTransfer,
  CleanedTransaction,
} from "../lib/finance";
