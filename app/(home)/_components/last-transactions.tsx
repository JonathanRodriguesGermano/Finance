import { Button } from "@/app/_components/ui/button";
import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_ICONS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
} from "@/app/_constants/transactions";
import { formatCurrency } from "@/app/_utils/currency";
import { TransactionType } from "@/app/generated/prisma/browser";
import { TransactionDto } from "@/app/_data/transaction-dto";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/app/_components/empty-state";

interface LastTransactionsProps {
  lastTransactions: TransactionDto[];
}

const LastTransactions = ({ lastTransactions }: LastTransactionsProps) => {
  const getAmountColor = (transaction: TransactionDto) => {
    if (transaction.type === TransactionType.EXPENSE) {
      return "text-danger";
    }
    if (transaction.type === TransactionType.DEPOSIT) {
      return "text-primary";
    }
    return "text-foreground";
  };
  const getAmountPrefix = (transaction: TransactionDto) => {
    if (transaction.type === TransactionType.DEPOSIT) {
      return "+";
    }
    return "-";
  };

  return (
    <section className="xl:sticky xl:top-20">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight">
          Últimas transações
        </h2>
        <Button
          variant="outline"
          className="rounded-full"
          nativeButton={false}
          render={<Link href="/transactions" />}
        >
          Ver mais
        </Button>
      </div>

      {lastTransactions.length === 0 ? (
        <EmptyState
          title="Nenhuma transação neste mês"
          description="Os últimos lançamentos do mês selecionado aparecem aqui."
        />
      ) : (
        <ul className="divide-y divide-white/[0.07] xl:max-h-[min(40rem,calc(100dvh-8.5rem))] xl:overflow-y-auto">
          {lastTransactions.map((transaction) => (
            <li
              key={transaction.id}
              className="flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                  <Image
                    src={`/${TRANSACTION_PAYMENT_METHOD_ICONS[transaction.paymentMethod]}`}
                    height={20}
                    width={20}
                    className="h-5 w-5"
                    alt={
                      TRANSACTION_PAYMENT_METHOD_LABELS[
                        transaction.paymentMethod
                      ]
                    }
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {transaction.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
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
              </div>
              <p
                className={`shrink-0 text-sm font-semibold tabular-nums ${getAmountColor(transaction)}`}
              >
                {getAmountPrefix(transaction)}
                {formatCurrency(transaction.amount)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default LastTransactions;
