"use client";

import { useState } from "react";
import { Pie, PieChart } from "recharts";

import { ChartConfig, ChartContainer } from "@/app/_components/ui/chart";
import { TRANSACTION_TYPE_COLORS } from "@/app/_constants/transactions";
import { TransactionType } from "@/app/generated/prisma/browser";
import { TransactionPercentagePerType } from "@/app/_data/get-dashboard/types";
import { formatCurrency } from "@/app/_utils/currency";
import EmptyState from "@/app/_components/empty-state";
import PercentageItem from "./percentage-item";

const chartConfig = {
  [TransactionType.INVESTMENT]: {
    label: "Investido",
    color: TRANSACTION_TYPE_COLORS[TransactionType.INVESTMENT],
  },
  [TransactionType.DEPOSIT]: {
    label: "Receita",
    color: TRANSACTION_TYPE_COLORS[TransactionType.DEPOSIT],
  },
  [TransactionType.EXPENSE]: {
    label: "Despesas",
    color: TRANSACTION_TYPE_COLORS[TransactionType.EXPENSE],
  },
  [TransactionType.OTHER]: {
    label: "Outros",
    color: TRANSACTION_TYPE_COLORS[TransactionType.OTHER],
  },
} satisfies ChartConfig;

const TYPE_LABELS = {
  [TransactionType.DEPOSIT]: "Receita",
  [TransactionType.EXPENSE]: "Despesas",
  [TransactionType.INVESTMENT]: "Investido",
  [TransactionType.OTHER]: "Outros",
} as const;

interface TransactionsPieChartProps {
  typesPercentage: TransactionPercentagePerType;
  depositsTotal: number;
  investmentsTotal: number;
  expensesTotal: number;
  otherTotal: number;
}

const toSafeNumber = (value: number) => (Number.isFinite(value) ? value : 0);

const getSliceType = (payload: unknown): TransactionType | null => {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "type" in payload &&
    typeof payload.type === "string" &&
    payload.type in TYPE_LABELS
  ) {
    return payload.type as TransactionType;
  }

  return null;
};

const TransactionsPieChart = ({
  depositsTotal,
  investmentsTotal,
  expensesTotal,
  typesPercentage,
  otherTotal,
}: TransactionsPieChartProps) => {
  const safeDeposits = toSafeNumber(depositsTotal);
  const safeExpenses = toSafeNumber(expensesTotal);
  const safeInvestments = toSafeNumber(investmentsTotal);
  const safeOther = toSafeNumber(otherTotal);
  const movementTotal =
    safeDeposits + safeExpenses + safeInvestments + safeOther;

  const chartData = [
    {
      type: TransactionType.DEPOSIT,
      amount: safeDeposits,
      fill: TRANSACTION_TYPE_COLORS[TransactionType.DEPOSIT],
    },
    {
      type: TransactionType.EXPENSE,
      amount: safeExpenses,
      fill: TRANSACTION_TYPE_COLORS[TransactionType.EXPENSE],
    },
    {
      type: TransactionType.INVESTMENT,
      amount: safeInvestments,
      fill: TRANSACTION_TYPE_COLORS[TransactionType.INVESTMENT],
    },
    {
      type: TransactionType.OTHER,
      amount: safeOther,
      fill: TRANSACTION_TYPE_COLORS[TransactionType.OTHER],
    },
  ].filter((item) => item.amount > 0);

  const hasChartData = chartData.length > 0;
  const [activeType, setActiveType] = useState<TransactionType | null>(null);
  const activeItem = chartData.find((item) => item.type === activeType);

  return (
    <section className="space-y-5">
      <h2 className="text-base font-semibold tracking-tight">
        Distribuição do mês
      </h2>

      {hasChartData ? (
        <div className="relative mx-auto h-56 w-full max-w-56">
          <ChartContainer
            config={chartConfig}
            className="aspect-square h-full min-h-56 w-full"
            initialDimension={{ width: 224, height: 224 }}
          >
            <PieChart onMouseLeave={() => setActiveType(null)}>
              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="type"
                innerRadius="68%"
                outerRadius="92%"
                paddingAngle={chartData.length > 1 ? 3 : 0}
                cornerRadius={4}
                stroke="transparent"
                onMouseEnter={(data) => {
                  const type = getSliceType(data.payload);
                  if (type) {
                    setActiveType(type);
                  }
                }}
                onClick={(data) => {
                  const type = getSliceType(data.payload);
                  if (type) {
                    setActiveType(type);
                  }
                }}
              />
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <p className="text-[11px] tracking-wide text-muted-foreground uppercase">
              {activeItem ? TYPE_LABELS[activeItem.type] : "Movimentado"}
            </p>
            <p className="mt-1 text-sm font-semibold tracking-tight tabular-nums">
              {formatCurrency(activeItem ? activeItem.amount : movementTotal)}
            </p>
          </div>
        </div>
      ) : (
        <EmptyState
          title="Sem movimentações neste mês"
          description="Quando houver lançamentos, a distribuição aparece aqui."
        />
      )}

      <div className="space-y-3">
        <PercentageItem
          color={TRANSACTION_TYPE_COLORS[TransactionType.DEPOSIT]}
          title="Receita"
          amount={safeDeposits}
          value={toSafeNumber(typesPercentage[TransactionType.DEPOSIT])}
        />
        <PercentageItem
          color={TRANSACTION_TYPE_COLORS[TransactionType.EXPENSE]}
          title="Despesas"
          amount={safeExpenses}
          value={toSafeNumber(typesPercentage[TransactionType.EXPENSE])}
        />
        <PercentageItem
          color={TRANSACTION_TYPE_COLORS[TransactionType.INVESTMENT]}
          title="Investido"
          amount={safeInvestments}
          value={toSafeNumber(typesPercentage[TransactionType.INVESTMENT])}
        />
        <PercentageItem
          color={TRANSACTION_TYPE_COLORS[TransactionType.OTHER]}
          title="Outros"
          amount={safeOther}
          value={toSafeNumber(typesPercentage[TransactionType.OTHER])}
        />
      </div>
    </section>
  );
};

export default TransactionsPieChart;
