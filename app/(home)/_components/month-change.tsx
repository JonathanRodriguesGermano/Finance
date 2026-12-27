interface MonthChangeProps {
  changePercent: number | null;
  invertTrend?: boolean;
}

const MonthChange = ({
  changePercent,
  invertTrend = false,
}: MonthChangeProps) => {
  if (changePercent === null) {
    return null;
  }

  const isIncrease = changePercent > 0;
  const isDecrease = changePercent < 0;
  const isFavorable = invertTrend ? isDecrease : isIncrease;
  const isUnfavorable = invertTrend ? isIncrease : isDecrease;
  const tone = isFavorable
    ? "text-primary"
    : isUnfavorable
      ? "text-danger"
      : "text-muted-foreground";
  const signedPercent = `${changePercent > 0 ? "+" : ""}${changePercent}%`;

  return (
    <p className={`text-xs tabular-nums ${tone}`}>
      {signedPercent} vs mês anterior
    </p>
  );
};

export default MonthChange;
