"use client";

import { DataTable } from "@/app/_components/ui/data-table";
import EmptyState from "@/app/_components/empty-state";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import {
  TRANSACTION_CATEGORY_OPTIONS,
  TRANSACTION_TYPE_OPTIONS,
} from "@/app/_constants/transactions";
import { TransactionDto } from "@/app/_data/transaction-dto";
import {
  TransactionCategory,
  TransactionType,
} from "@/app/generated/prisma/browser";
import { useMemo, useState } from "react";
import { transactionColumns } from "../_columns";
import TransactionsList from "./transactions-list";

const ALL_FILTER = "all";

interface TransactionsBrowserProps {
  transactions: TransactionDto[];
}

const TransactionsBrowser = ({ transactions }: TransactionsBrowserProps) => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState(ALL_FILTER);
  const [category, setCategory] = useState(ALL_FILTER);

  const hasActiveFilters =
    query.trim().length > 0 || type !== ALL_FILTER || category !== ALL_FILTER;

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesName =
        normalizedQuery.length === 0 ||
        transaction.name.toLowerCase().includes(normalizedQuery);
      const matchesType =
        type === ALL_FILTER || transaction.type === (type as TransactionType);
      const matchesCategory =
        category === ALL_FILTER ||
        transaction.category === (category as TransactionCategory);

      return matchesName && matchesType && matchesCategory;
    });
  }, [transactions, query, type, category]);

  const filteredCount = filteredTransactions.length;
  const totalCount = transactions.length;

  const clearFilters = () => {
    setQuery("");
    setType(ALL_FILTER);
    setCategory(ALL_FILTER);
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground tabular-nums">
        {hasActiveFilters
          ? `${filteredCount} de ${totalCount} ${
              totalCount === 1 ? "lançamento" : "lançamentos"
            }`
          : `${totalCount} ${totalCount === 1 ? "lançamento" : "lançamentos"}`}
      </p>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por nome"
          aria-label="Buscar por nome"
          className="rounded-full md:max-w-xs"
        />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger
            className="w-full rounded-full md:w-[11rem]"
            aria-label="Filtrar por tipo"
          >
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER}>Todos os tipos</SelectItem>
            {TRANSACTION_TYPE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger
            className="w-full rounded-full md:w-[12.5rem]"
            aria-label="Filtrar por categoria"
          >
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER}>Todas as categorias</SelectItem>
            {TRANSACTION_CATEGORY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasActiveFilters ? (
          <Button
            type="button"
            variant="ghost"
            className="h-11 rounded-full md:h-9"
            onClick={clearFilters}
          >
            Limpar filtros
          </Button>
        ) : null}
      </div>

      {filteredCount === 0 ? (
        <EmptyState
          title="Nenhum lançamento com esses filtros."
          description="Tente outro nome, tipo ou categoria."
        />
      ) : (
        <>
          <div className="lg:hidden">
            <TransactionsList transactions={filteredTransactions} />
          </div>
          <div className="hidden lg:block">
            <DataTable
              columns={transactionColumns}
              data={filteredTransactions}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default TransactionsBrowser;
