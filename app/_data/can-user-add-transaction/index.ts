import { getCurrentMonthTransactions } from "../get-current-month-transactions";
import { getUserSession } from "@/app/_lib/auth";

export const canUserAddTransaction = async () => {
  const { isPremium } = await getUserSession();

  if (isPremium) {
    return true;
  }

  const currentMonthTransactions = await getCurrentMonthTransactions();
  if (currentMonthTransactions >= 10) {
    return false;
  }
  return true;
};
