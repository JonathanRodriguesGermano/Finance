import {
  PiggyBankIcon,
  TagIcon,
  TrendingDownIcon,
  TrendingUpIcon,
} from "lucide-react";
import AddTransactionButton from "@/app/_components/add-transaction-button";
import { TRANSACTION_TYPE_COLORS } from "@/app/_constants/transactions";
import { TransactionType } from "@/app/generated/prisma/browser";
import { formatCurrency } from "@/app/_utils/currency";
import MonthChange from "./month-change";
import SummaryCard from "./summary-card";

interface SummaryCardsProps {
  monthLabel: string;
  balance: number;
  depositsTotal: number;
  investmentsTotal: number;
  expensesTotal: number;
  otherTotal: number;
  balanceChangePercent: number | null;
  depositsChangePercent: number | null;
  investmentsChangePercent: number | null;
  expensesChangePercent: number | null;
  userCanAddTransaction?: boolean;
}

const SummaryCards = ({
  monthLabel,
  balance,
  depositsTotal,
  expensesTotal,
  investmentsTotal,
  otherTotal,
  balanceChangePercent,
  depositsChangePercent,
  investmentsChangePercent,
  expensesChangePercent,
  userCanAddTransaction,
}: SummaryCardsProps) => {
  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Saldo disponível</p>
          <p
            className={`text-[2.35rem] leading-none font-semibold tracking-tight tabular-nums md:text-5xl ${
              balance < 0 ? "text-danger" : "text-foreground"
            }`}
          >
            {formatCurrency(balance)}
          </p>
          <MonthChange changePercent={balanceChangePercent} />
          <p className="max-w-lg text-sm text-muted-foreground">
            Resultado de {monthLabel}: receitas menos investimentos, despesas e
            outros.
          </p>
        </div>
        <AddTransactionButton
          userCanAddTransaction={userCanAddTransaction}
          className="h-11 w-full md:h-9 md:w-auto"
        />
      </section>

      <div className="metric-carousel hide-scrollbar -mr-[var(--page-inset-right)] -ml-[var(--page-inset-left)] flex snap-x snap-mandatory scroll-pr-[var(--page-inset-right)] scroll-pl-[var(--page-inset-left)] gap-3 pr-[var(--page-inset-right)] pl-[var(--page-inset-left)] md:mx-0 md:grid md:scroll-px-0 md:grid-cols-4 md:gap-4 md:px-0">
        <SummaryCard
          icon={<PiggyBankIcon className="size-4" />}
          title="Investido"
          amount={investmentsTotal}
          accent={TRANSACTION_TYPE_COLORS[TransactionType.INVESTMENT]}
          changePercent={investmentsChangePercent}
        />
        <SummaryCard
          icon={<TrendingUpIcon className="size-4 text-primary" />}
          title="Receita"
          amount={depositsTotal}
          accent={TRANSACTION_TYPE_COLORS[TransactionType.DEPOSIT]}
          amountClassName="text-primary"
          changePercent={depositsChangePercent}
        />
        <SummaryCard
          icon={<TrendingDownIcon className="size-4 text-danger" />}
          title="Despesas"
          amount={expensesTotal}
          accent={TRANSACTION_TYPE_COLORS[TransactionType.EXPENSE]}
          amountClassName="text-danger"
          changePercent={expensesChangePercent}
          invertTrend
        />
        <SummaryCard
          icon={<TagIcon className="size-4" />}
          title="Outros"
          amount={otherTotal}
          accent={TRANSACTION_TYPE_COLORS[TransactionType.OTHER]}
        />
      </div>
    </div>
  );
};

export default SummaryCards;
