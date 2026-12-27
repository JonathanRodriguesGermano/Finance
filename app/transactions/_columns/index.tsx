"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { type DataTableFeatures } from "@/app/_components/ui/data-table-features";
import { TransactionDto } from "@/app/_data/transaction-dto";
import TransactionTypeBadge from "../_components/type-badge";

export type { TransactionDto };

const columnHelper = createColumnHelper<DataTableFeatures, TransactionDto>();

import {
  TRANSACTION_CATEGORY_LABELS,
  TRANSACTION_PAYMENT_METHOD_LABELS,
} from "@/app/_constants/transactions";
import { formatCurrency } from "@/app/_utils/currency";
import EditTransactionButton from "../_components/edit-transaction-button";
import DeleteTransactionButton from "../_components/delete-transaction-button";
import {
  getTransactionAmountClassName,
  getTransactionAmountPrefix,
} from "../_utils/transaction-amount";

export const transactionColumns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Nome",
    cell: ({ row: { original: transaction } }) => (
      <span className="font-medium">{transaction.name}</span>
    ),
  }),
  columnHelper.accessor("type", {
    header: "Tipo",
    cell: ({ row: { original: transaction } }) => (
      <TransactionTypeBadge transaction={transaction} />
    ),
  }),
  columnHelper.accessor("category", {
    header: "Categoria",
    cell: ({ row: { original: transaction } }) => (
      <span className="text-muted-foreground">
        {TRANSACTION_CATEGORY_LABELS[transaction.category]}
      </span>
    ),
  }),
  columnHelper.accessor("paymentMethod", {
    header: "Método",
    cell: ({ row: { original: transaction } }) => (
      <span className="text-muted-foreground">
        {TRANSACTION_PAYMENT_METHOD_LABELS[transaction.paymentMethod]}
      </span>
    ),
  }),
  columnHelper.accessor("date", {
    header: "Data",
    cell: ({ row: { original: transaction } }) => (
      <span className="text-muted-foreground tabular-nums">
        {new Date(transaction.date).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </span>
    ),
  }),
  columnHelper.accessor("amount", {
    header: "Valor",
    cell: ({ row: { original: transaction } }) => (
      <span
        className={`font-medium tabular-nums ${getTransactionAmountClassName(transaction.type)}`}
      >
        {getTransactionAmountPrefix(transaction.type)}
        {formatCurrency(transaction.amount)}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "",
    cell: ({ row: { original: transaction } }) => {
      return (
        <div className="flex justify-end gap-1">
          <EditTransactionButton transaction={transaction} />
          <DeleteTransactionButton
            transactionId={transaction.id}
            transactionName={transaction.name}
          />
        </div>
      );
    },
  }),
]);
