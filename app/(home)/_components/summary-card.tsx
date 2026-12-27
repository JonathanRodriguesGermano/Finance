import { formatCurrency } from "@/app/_utils/currency";
import { ReactNode } from "react";
import MonthChange from "./month-change";

interface SummaryCardProps {
  icon: ReactNode;
  title: string;
  amount: number;
  accent: string;
  amountClassName?: string;
  changePercent?: number | null;
  invertTrend?: boolean;
}

const SummaryCard = ({
  icon,
  title,
  amount,
  accent,
  amountClassName,
  changePercent,
  invertTrend,
}: SummaryCardProps) => {
  return (
    <article className="surface min-w-[160px] shrink-0 snap-start rounded-xl p-4 md:min-w-0">
      <span
        className="mb-3 block h-0.5 w-8 rounded-full"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <p className="text-sm">{title}</p>
      </div>
      <p
        className={`mt-3 text-xl font-semibold tracking-tight tabular-nums ${
          amountClassName ?? "text-foreground"
        }`}
      >
        {formatCurrency(amount)}
      </p>
      {changePercent !== undefined ? (
        <div className="mt-1">
          <MonthChange
            changePercent={changePercent}
            invertTrend={invertTrend}
          />
        </div>
      ) : null}
    </article>
  );
};

export default SummaryCard;
