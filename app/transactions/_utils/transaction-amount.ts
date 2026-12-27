import { TransactionType } from "@/app/generated/prisma/browser";

export const getTransactionAmountClassName = (type: TransactionType) => {
  if (type === TransactionType.EXPENSE) {
    return "text-danger";
  }

  if (type === TransactionType.DEPOSIT) {
    return "text-primary";
  }

  return "text-foreground";
};

export const getTransactionAmountPrefix = (type: TransactionType) => {
  if (type === TransactionType.DEPOSIT) {
    return "+";
  }

  return "-";
};
