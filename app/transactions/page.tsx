import { db } from "../_lib/prisma";
import { DataTable } from "../_components/ui/data-table";
import { transactionColumns } from "./_columns";
import AddTransactionButton from "../_components/add-transaction-button";
import AppShell from "../_components/app-shell";
import { requireAuth } from "../_lib/auth";
import { toTransactionDtos } from "@/app/_data/transaction-dto";
import { ScrollArea } from "../_components/ui/scroll-area";
import { canUserAddTransaction } from "../_data/can-user-add-transaction";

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
  return (
    <AppShell>
      <div className="flex flex-col space-y-6 overflow-hidden p-6">
        {/* TÍTULO E BOTÃO */}
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-bold">Transações</h1>
          <AddTransactionButton userCanAddTransaction={userCanAddTransaction} />
        </div>
        <ScrollArea className="h-full">
          <DataTable columns={transactionColumns} data={transactions} />
        </ScrollArea>
      </div>
    </AppShell>
  );
};

export default TransactionsPage;
