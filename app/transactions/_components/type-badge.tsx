import { Badge } from "@/app/_components/ui/badge";
import { TRANSACTION_TYPE_COLORS } from "@/app/_constants/transactions";
import {
  type Transaction,
  TransactionType,
} from "@/app/generated/prisma/browser";

interface TransactionTypeBadgeProps {
  transaction: Pick<Transaction, "type">;
}

const TYPE_BADGE = {
  [TransactionType.DEPOSIT]: {
    label: "Depósito",
    className: "bg-primary/10 text-primary",
  },
  [TransactionType.EXPENSE]: {
    label: "Despesa",
    className: "bg-danger/10 text-danger",
  },
  [TransactionType.INVESTMENT]: {
    label: "Investimento",
    className: "bg-white/[0.06] text-foreground",
  },
  [TransactionType.OTHER]: {
    label: "Outros",
    className: "bg-[#B0893E]/15 text-[#B0893E]",
  },
} as const;

const TransactionTypeBadge = ({ transaction }: TransactionTypeBadgeProps) => {
  const badge = TYPE_BADGE[transaction.type];

  return (
    <Badge className={`${badge.className} hover:bg-transparent`}>
      <span
        className="size-1.5 rounded-full"
        style={{ backgroundColor: TRANSACTION_TYPE_COLORS[transaction.type] }}
        aria-hidden="true"
      />
      {badge.label}
    </Badge>
  );
};

export default TransactionTypeBadge;
