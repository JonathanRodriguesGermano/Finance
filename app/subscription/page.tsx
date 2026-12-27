import { CheckIcon, XIcon } from "lucide-react";
import AppShell from "../_components/app-shell";
import { getUserSession } from "../_lib/auth";
import AcquirePlanButton from "./_components/acquire-plan-button";
import { Badge } from "../_components/ui/badge";
import { getCurrentMonthTransactions } from "../_data/get-current-month-transactions";
import { formatCurrency } from "../_utils/currency";

const SubscriptionPage = async () => {
  const { isPremium } = await getUserSession();
  const currentMonthTransactions = await getCurrentMonthTransactions();
  const hasPremiumPlan = isPremium;

  return (
    <AppShell>
      <div className="page-gutter mx-auto flex w-full max-w-5xl flex-col gap-8 py-6 md:gap-10 md:py-8">
        <header className="space-y-1">
          <p className="text-sm text-muted-foreground">Conta</p>
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight md:text-4xl">
            Assinatura
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            {hasPremiumPlan
              ? "Seu plano Premium está ativo. Você pode gerenciar a cobrança quando quiser."
              : "Compare os planos e escolha o que acompanha o seu uso."}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <article className="surface flex w-full flex-col rounded-xl p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight">
                Plano Básico
              </h2>
            </div>
            <p className="mt-5 text-4xl font-semibold tracking-tight tabular-nums">
              {formatCurrency(0)}
              <span className="ml-2 text-base font-medium text-muted-foreground">
                /mês
              </span>
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>
                  Apenas 10 transações por mês{" "}
                  <span className="text-muted-foreground tabular-nums">
                    ({currentMonthTransactions}/10)
                  </span>
                </p>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <XIcon className="mt-0.5 size-4 shrink-0" />
                <p>Relatórios de IA</p>
              </li>
            </ul>
          </article>

          <article
            className={`flex w-full flex-col rounded-xl p-5 md:p-6 ${
              hasPremiumPlan ? "border border-primary/30 bg-surface" : "surface"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight">
                Plano Premium
              </h2>
              {hasPremiumPlan ? (
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                  Ativo
                </Badge>
              ) : null}
            </div>
            <p className="mt-5 text-4xl font-semibold tracking-tight tabular-nums">
              {formatCurrency(19)}
              <span className="ml-2 text-base font-medium text-muted-foreground">
                /mês
              </span>
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>Transações ilimitadas</p>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>Relatórios de IA</p>
              </li>
            </ul>
            <div className="mt-8">
              <AcquirePlanButton />
            </div>
          </article>
        </div>
      </div>
    </AppShell>
  );
};

export default SubscriptionPage;
