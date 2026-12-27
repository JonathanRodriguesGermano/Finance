import { formatCurrency } from "@/app/_utils/currency";

interface PercentageItemProps {
  color: string;
  title: string;
  amount: number;
  value: number;
}

const PercentageItem = ({
  color,
  title,
  amount,
  value,
}: PercentageItemProps) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        <p className="truncate text-sm text-muted-foreground">{title}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-medium tabular-nums">
          {formatCurrency(amount)}
        </p>
        <p className="text-xs text-muted-foreground tabular-nums">{value}%</p>
      </div>
    </div>
  );
};

export default PercentageItem;
