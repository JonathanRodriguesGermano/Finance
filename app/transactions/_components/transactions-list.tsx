import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_ICONS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
} from "@/app/_constants/transactions";
import { TransactionDto } from "@/app/_data/transaction-dto";
import { formatCurrency } from "@/app/_utils/currency";
import Image from "next/image";
import DeleteTransactionButton from "./delete-transaction-button";
import EditTransactionButton from "./edit-transaction-button";
import TransactionTypeBadge from "./type-badge";
import {
  getTransactionAmountClassName,
  getTransactionAmountPrefix,
} from "../_utils/transaction-amount";

interface TransactionsListProps {
  transactions: TransactionDto[];
}

const TransactionsList = ({ transactions }: TransactionsListProps) => {
  return (
    <ul className="divide-y divide-white/[0.07]">
      {transactions.map((transaction) => (
        <li
          key={transaction.id}
          className="flex min-h-[72px] items-start gap-3 py-4 transition-colors hover:bg-white/[0.03]"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
            <Image
              src={`/${TRANSACTION_PAYMENT_METHOD_ICONS[transaction.paymentMethod]}`}
              height={20}
              width={20}
              className="h-5 w-5"
              alt={TRANSACTION_PAYMENT_METHOD_LABELS[transaction.paymentMethod]}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {transaction.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {TRANSACTION_CATEGORY_LABELS[transaction.category]}
                  {" · "}
                  <span className="tabular-nums">
                    {new Date(transaction.date).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </p>
              </div>
              <p
                className={`shrink-0 text-sm font-semibold tabular-nums ${getTransactionAmountClassName(transaction.type)}`}
              >
                {getTransactionAmountPrefix(transaction.type)}
                {formatCurrency(transaction.amount)}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <TransactionTypeBadge transaction={transaction} />
              <div className="flex items-center">
                <EditTransactionButton
                  transaction={transaction}
                  className="size-10"
                />
                <DeleteTransactionButton
                  transactionId={transaction.id}
                  transactionName={transaction.name}
                  className="size-10"
                />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TransactionsList;
