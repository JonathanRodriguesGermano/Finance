import { redirect } from "next/navigation";
import AppShell from "../_components/app-shell";
import SummaryCards from "./_components/summary-cards";
import TimeSelect from "./_components/time-select";
import { format, isMatch } from "date-fns";
import { ptBR } from "date-fns/locale";
import { getUserSession, requireAuth } from "../_lib/auth";
import TransactionsPieChart from "./_components/transactions-pie-chart";
import { getDashboard } from "../_data/get-dashboard";
import ExpensesPerCategory from "./_components/expenses-per-category";
import LastTransactions from "./_components/last-transactions";
import { canUserAddTransaction } from "../_data/can-user-add-transaction";
import AiReportButton from "./_components/ai-report-button";
import DashboardGreeting from "./_components/dashboard-greeting";

interface HomeProps {
  searchParams: Promise<{
    month?: string;
  }>;
}

const getSaoPauloHour = () => {
  const hour = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    hour: "numeric",
    hourCycle: "h23",
  }).format(new Date());

  return Number(hour);
};

const getDayPeriodGreeting = () => {
  const hour = getSaoPauloHour();

  if (hour < 12) {
    return "Bom dia";
  }

  if (hour < 18) {
    return "Boa tarde";
  }

  return "Boa noite";
};

const getMonthLabel = (month: string) => {
  const monthDate = new Date(new Date().getFullYear(), Number(month) - 1, 1);
  const label = format(monthDate, "MMMM 'de' yyyy", { locale: ptBR });

  return label.charAt(0).toUpperCase() + label.slice(1);
};

const Home = async ({ searchParams }: HomeProps) => {
  await requireAuth();

  const { month } = await searchParams;

  const monthIsInvalid = !month || !isMatch(month, "MM");
  if (monthIsInvalid) {
    const currentMonth = format(new Date(), "MM");
    redirect(`?month=${currentMonth}`);
  }
  const dashboard = await getDashboard(month);
  const userCanAddTransaction = await canUserAddTransaction();
  const isPremium = await getUserSession();
  const monthLabel = getMonthLabel(month);

  return (
    <AppShell>
      <div className="page-gutter mx-auto flex w-full max-w-7xl flex-col gap-8 py-6 md:gap-10 md:py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1">
            <DashboardGreeting period={getDayPeriodGreeting()} />
            <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight md:text-4xl">
              {monthLabel}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AiReportButton
              month={month}
              hasPremiumPlan={isPremium.isPremium}
            />
            <TimeSelect />
          </div>
        </header>

        <SummaryCards
          monthLabel={monthLabel}
          balance={dashboard.balance}
          depositsTotal={dashboard.depositsTotal}
          investmentsTotal={dashboard.investmentsTotal}
          expensesTotal={dashboard.expensesTotal}
          otherTotal={dashboard.otherTotal}
          balanceChangePercent={dashboard.balanceChangePercent}
          depositsChangePercent={dashboard.depositsChangePercent}
          investmentsChangePercent={dashboard.investmentsChangePercent}
          expensesChangePercent={dashboard.expensesChangePercent}
          userCanAddTransaction={userCanAddTransaction}
        />

        <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.75fr)] xl:items-start xl:gap-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
            <TransactionsPieChart {...dashboard} />
            <ExpensesPerCategory
              expensesPerCategory={dashboard.totalExpensePerCategory}
            />
          </div>
          <LastTransactions lastTransactions={dashboard.lastTransactions} />
        </div>
      </div>
    </AppShell>
  );
};

export default Home;
