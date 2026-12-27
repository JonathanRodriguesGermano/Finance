import { db } from "../_lib/prisma";
import { DataTable } from "../_components/ui/data-table";
import { transactionColumns } from "./_columns";
import AddTransactionButton from "../_components/add-transaction-button";
import AppShell from "../_components/app-shell";
import { requireAuth } from "../_lib/auth";
import { toTransactionDtos } from "@/app/_data/transaction-dto";
import { canUserAddTransaction } from "../_data/can-user-add-transaction";
import TransactionsList from "./_components/transactions-list";

const TransactionsPage = async () => {
  const userId = await requireAuth();

  const transactions = toTransactionDtos(
    await db.transaction.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
    }),
  );

  const userCanAddTransaction = await canUserAddTransaction();
  const transactionCount = transactions.length;

  return (
    <AppShell>
      <div className="page-gutter mx-auto flex w-full max-w-7xl flex-col gap-8 py-6 md:gap-10 md:py-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="text-sm text-muted-foreground">Histórico</p>
            <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight md:text-4xl">
              Transações
            </h1>
            {transactionCount > 0 ? (
              <p className="text-sm text-muted-foreground tabular-nums">
                {transactionCount}{" "}
                {transactionCount === 1 ? "lançamento" : "lançamentos"}
              </p>
            ) : null}
          </div>
          <AddTransactionButton
            userCanAddTransaction={userCanAddTransaction}
            className="h-11 w-full md:h-9 md:w-auto"
          />
        </header>

        {transactionCount === 0 ? (
          <section className="py-12">
            <p className="text-base font-medium">Nenhuma transação ainda</p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Adicione o primeiro lançamento para começar o histórico.
            </p>
          </section>
        ) : (
          <>
            <div className="lg:hidden">
              <TransactionsList transactions={transactions} />
            </div>
            <div className="hidden lg:block">
              <DataTable columns={transactionColumns} data={transactions} />
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
};

export default TransactionsPage;
