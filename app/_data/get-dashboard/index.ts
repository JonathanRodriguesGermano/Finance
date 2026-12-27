import { db } from "@/app/_lib/prisma";
import { TransactionType } from "@/app/generated/prisma/browser";
import { toTransactionDtos } from "@/app/_data/transaction-dto";
import { TotalExpensePerCategory, TransactionPercentagePerType } from "./types";
import { endOfMonth, startOfMonth } from "date-fns";
import { requireAuth } from "@/app/_lib/auth";

const toAmount = (value: unknown) => Number(value ?? 0);

const getChangePercent = (current: number, previous: number) => {
  if (previous === 0) {
    return null;
  }

  return Math.round(((current - previous) / Math.abs(previous)) * 100);
};

const getMonthWhere = (userId: string, monthDate: Date) => ({
  userId,
  date: {
    gte: startOfMonth(monthDate),
    lt: endOfMonth(monthDate),
  },
});

const getMonthTotals = async (where: ReturnType<typeof getMonthWhere>) => {
  const [deposits, investments, expenses, other] = await Promise.all([
    db.transaction.aggregate({
      where: { ...where, type: TransactionType.DEPOSIT },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where: { ...where, type: TransactionType.INVESTMENT },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where: { ...where, type: TransactionType.EXPENSE },
      _sum: { amount: true },
    }),
    db.transaction.aggregate({
      where: { ...where, type: TransactionType.OTHER },
      _sum: { amount: true },
    }),
  ]);

  const depositsTotal = toAmount(deposits._sum.amount);
  const investmentsTotal = toAmount(investments._sum.amount);
  const expensesTotal = toAmount(expenses._sum.amount);
  const otherTotal = toAmount(other._sum.amount);

  return {
    depositsTotal,
    investmentsTotal,
    expensesTotal,
    otherTotal,
    balance: depositsTotal - investmentsTotal - expensesTotal - otherTotal,
  };
};

export const getDashboard = async (month: string) => {
  const userId = await requireAuth();
  const monthDate = new Date(new Date().getFullYear(), Number(month) - 1, 1);
  const previousMonthDate = new Date(
    monthDate.getFullYear(),
    monthDate.getMonth() - 1,
    1,
  );

  const where = getMonthWhere(userId, monthDate);
  const previousWhere = getMonthWhere(userId, previousMonthDate);

  const [
    currentTotals,
    previousTotals,
    transactionsAggregate,
    expensesByCategory,
    lastTransactions,
  ] = await Promise.all([
    getMonthTotals(where),
    getMonthTotals(previousWhere),
    db.transaction.aggregate({
      where,
      _sum: { amount: true },
    }),
    db.transaction.groupBy({
      by: ["category"],
      where: {
        ...where,
        type: TransactionType.EXPENSE,
      },
      _sum: {
        amount: true,
      },
    }),
    db.transaction.findMany({
      where,
      orderBy: { date: "desc" },
      take: 20,
    }),
  ]);

  const {
    depositsTotal,
    investmentsTotal,
    expensesTotal,
    otherTotal,
    balance,
  } = currentTotals;
  const transactionsTotal = toAmount(transactionsAggregate._sum.amount);
  const typesPercentage: TransactionPercentagePerType = {
    [TransactionType.DEPOSIT]: Math.round(
      (Number(depositsTotal || 0) / Number(transactionsTotal)) * 100,
    ),
    [TransactionType.EXPENSE]: Math.round(
      (Number(expensesTotal || 0) / Number(transactionsTotal)) * 100,
    ),
    [TransactionType.INVESTMENT]: Math.round(
      (Number(investmentsTotal || 0) / Number(transactionsTotal)) * 100,
    ),
    [TransactionType.OTHER]: Math.round(
      (Number(otherTotal || 0) / Number(transactionsTotal)) * 100,
    ),
  };
  const totalExpensePerCategory: TotalExpensePerCategory[] =
    expensesByCategory.map((category) => ({
      category: category.category,
      totalAmount: Number(category._sum.amount),
      percentageOfTotal: Math.round(
        (Number(category._sum.amount) / Number(expensesTotal)) * 100,
      ),
    }));

  return {
    balance,
    depositsTotal,
    investmentsTotal,
    expensesTotal,
    otherTotal,
    balanceChangePercent: getChangePercent(balance, previousTotals.balance),
    depositsChangePercent: getChangePercent(
      depositsTotal,
      previousTotals.depositsTotal,
    ),
    expensesChangePercent: getChangePercent(
      expensesTotal,
      previousTotals.expensesTotal,
    ),
    investmentsChangePercent: getChangePercent(
      investmentsTotal,
      previousTotals.investmentsTotal,
    ),
    typesPercentage,
    totalExpensePerCategory,
    lastTransactions: toTransactionDtos(lastTransactions),
  };
};
