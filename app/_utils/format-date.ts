const transactionDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export const formatTransactionDate = (date: Date | string) => {
  return transactionDateFormatter.format(new Date(date));
};
