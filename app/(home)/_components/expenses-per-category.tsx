import { Progress } from "@/app/_components/ui/progress";
import { TRANSACTION_CATEGORY_LABELS } from "@/app/_constants/transactions";
import { TotalExpensePerCategory } from "@/app/_data/get-dashboard/types";
import { formatCurrency } from "@/app/_utils/currency";
import EmptyState from "@/app/_components/empty-state";

interface ExpensesPerCategoryProps {
  expensesPerCategory: TotalExpensePerCategory[];
}

const toSafeNumber = (value: number) => (Number.isFinite(value) ? value : 0);

const ExpensesPerCategory = ({
  expensesPerCategory,
}: ExpensesPerCategoryProps) => {
  const leadingAmount = expensesPerCategory.reduce(
    (max, category) => Math.max(max, toSafeNumber(category.totalAmount)),
    0,
  );

  return (
    <section className="space-y-5">
      <h2 className="text-base font-semibold tracking-tight">
        Gastos por categoria
      </h2>

      {expensesPerCategory.length === 0 ? (
        <EmptyState
          title="Nenhuma despesa neste mês"
          description="As categorias aparecem assim que houver gastos lançados."
        />
      ) : (
        <div className="space-y-5">
          {expensesPerCategory.map((category) => {
            const amount = toSafeNumber(category.totalAmount);
            const percentage = toSafeNumber(category.percentageOfTotal);
            const isLeading = leadingAmount > 0 && amount === leadingAmount;

            return (
              <div key={category.category} className="space-y-2">
                <div className="flex w-full items-baseline justify-between gap-3">
                  <p
                    className={`min-w-0 truncate text-sm text-foreground ${
                      isLeading ? "font-medium" : ""
                    }`}
                  >
                    {TRANSACTION_CATEGORY_LABELS[category.category]}
                  </p>
                  <div className="flex shrink-0 items-baseline gap-3">
                    <p className="text-sm text-muted-foreground tabular-nums">
                      {formatCurrency(amount)}
                    </p>
                    <p className="text-sm font-medium tabular-nums">
                      {percentage}%
                    </p>
                  </div>
                </div>
                <Progress
                  value={percentage}
                  className="h-1 bg-white/[0.06]"
                  indicatorClassName={isLeading ? "bg-danger" : "bg-danger/70"}
                />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ExpensesPerCategory;
