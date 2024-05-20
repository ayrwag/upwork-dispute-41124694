// types/coinTransactionSummary.ts
export type CoinTransactionSummary = {
    type: "Read" | "Nonread";
    id: number;
    timestamp: string;
    amount: number;
    description: string;
};
