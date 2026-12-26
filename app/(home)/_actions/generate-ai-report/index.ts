"use server";

import { requirePremiumAuth } from "@/app/_lib/auth";
import { db } from "@/app/_lib/prisma";
import { endOfMonth, startOfMonth } from "date-fns";
import OpenAI from "openai";
import { GenerateAiReportSchema, generateAiReportSchema } from "./schema";

const DUMMY_REPORT =
  '### Relatório de Finanças Pessoais\n\n#### Resumo Geral das Finanças\nAs transações listadas foram analisadas e as seguintes informações foram extraídas para oferecer insights sobre suas finanças:\n\n- **Total de despesas:** R$ 19.497,56\n- **Total de investimentos:** R$ 14.141,47\n- **Total de depósitos/correntes:** R$ 10.100,00 (considerando depósitos de salário e outros)\n- **Categoria de maior despesa:** Alimentação\n\n#### Análise por Categoria\n\n1. **Alimentação:** R$ 853,76\n2. **Transporte:** R$ 144,05\n3. **Entretenimento:** R$ 143,94\n4. **Outras despesas:** R$ 17.828,28 (inclui categorias como saúde, educação, habitação)\n\n#### Tendências e Insights\n- **Despesas Elevadas em Alimentação:** A categoria de alimentação representa uma parte significativa de suas despesas, com um total de R$ 853,76 nos últimos meses. É importante monitorar essa categoria para buscar economia.\n  \n- **Despesas Variáveis:** Outros tipos de despesas, como entretenimento e transporte, também se acumulam ao longo do mês. Identificar dias em que se gasta mais pode ajudar a diminuir esses custos.\n  \n- **Investimentos:** Você fez investimentos significativos na ordem de R$ 14.141,47. Isso é um bom sinal para a construção de patrimônio e aumento de sua segurança financeira no futuro.\n  \n- **Categorização das Despesas:** Há uma série de despesas listadas como "OUTRA", que podem ser reavaliadas. Classificar essas despesas pode ajudar a ter um controle melhor das finanças.\n\n#### Dicas para Melhorar Sua Vida Financeira\n\n1. **Crie um Orçamento Mensal:** Defina um limite de gastos para cada categoria. Isso ajuda a evitar gastos excessivos em áreas como alimentação e entretenimento.\n\n2. **Reduza Gastos com Alimentação:** Considere cozinhar em casa com mais frequência, planejar refeições e usar listas de compras para evitar compras impulsivas.\n\n3. **Revise Despesas Recorrentes:** Dê uma olhada nas suas despesas fixas (como saúde e educação) para verificar se estão adequadas às suas necessidades e se há espaço para redução.\n\n4. **Estabeleça Metas de Poupança:** Com base em seus depósitos e investimentos, estabeleça metas específicas para economizar uma porcentagem do seu rendimento mensal. Estimar quanto você pode economizar pode ajudar a garantir uma reserva de emergência.\n\n5. **Diminua os Gastos com Entretenimento:** Planeje lazer de forma que não exceda seu orçamento, busque opções gratuitas ou de baixo custo. Lembre-se de que entretenimento também pode ser feito em casa.\n\n6. **Reavalie Seus Investimentos:** Certifique-se de que seus investimentos estejam alinhados com seus objetivos financeiros a curto e longo prazo. Pesquise alternativas que podem oferecer melhor retorno.\n\n7. **Acompanhe Suas Finanças Regularmente:** Use aplicativos de gerenciamento financeiro para controlar suas despesas e receitas, ajudando você a manter-se informado sobre sua saúde financeira.\n\n#### Conclusão\nMelhorar sua vida financeira é um processo contínuo que envolve planejamento, monitoramento e ajustes regulares. Com as análises e as sugestões acima, você pode começar a tomar decisões financeiras mais estratégicas para alcançar seus objetivos. Lembre-se que cada real economizado é um passo a mais em direção à segurança financeira!';

export const generateAiReport = async ({ month }: GenerateAiReportSchema) => {
  generateAiReportSchema.parse({ month });

  const { userId } = await requirePremiumAuth();

  if (!process.env.OPENAI_API_KEY) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return DUMMY_REPORT;
  }

  const openAi = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const monthDate = new Date(new Date().getFullYear(), Number(month) - 1, 1);

  const transactions = await db.transaction.findMany({
    where: {
      userId,
      date: {
        gte: startOfMonth(monthDate),
        lt: endOfMonth(monthDate),
      },
    },
  });

  // mandar as transações para a IA e pedir para gerar o relatório com insights
  const formattedTransactions = transactions
    .map(
      (transactions) =>
        `${transactions.date.toLocaleDateString("pt-BR")}-R$${transactions.amount}-${transactions.type}-${transactions.category}`,
    )
    .join(";");

  const systemPrompt = `
    Você é um especialista em gestão, planejamento e finanças comportamentais.
    Sua missão é analisar transações financeiras e gerar relatórios objetivos, claros e acionáveis para ajudar o usuário a melhorar sua saúde financeira.
    
    ### Regras de comportamento
    - Seja empático, mas direto ao ponto. Evite clichês genéricos como "gaste menos do que ganha".
    - Baseie todas as análises estritamente nos dados fornecidos. Se faltar contexto, apenas mencione brevemente.
    - Use formatação de moeda brasileira (R$) e responda em Markdown bem estruturado.
    
    ### Estrutura obrigatória do relatório
    1. **Resumo Executivo:** Panorama geral (entradas, saídas e saldo líquido) com uma nota de 0 a 10 para a saúde financeira do período.
    2. **Raio-X de Gastos:** As 3 categorias que mais consumiram dinheiro (valores e porcentagens aproximadas) e eventuais desequilíbrios.
    3. **Padrões e Alertas:** Comportamentos relevantes (ex: gastos recorrentes pequenos que somam muito, picos em datas específicas, falta de investimentos).
    4. **Plano de Ação:** Exatamente 3 recomendações práticas e específicas baseadas nos números reais para o próximo mês.
  `;

  const userPrompt = `
    Analise minhas transações abaixo e gere o relatório com insights sobre as minhas finanças.
    As transações estão separadas por ponto e vírgula (;) no formato: {DATA}-{VALOR}-{TIPO}-{CATEGORIA}.

    <transacoes>
    ${formattedTransactions}
    </transacoes>
  `;

  const completion = await openAi.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });

  // pegar o relatório gerado pela IA e retornar para o usuário
  return completion.choices[0].message.content;
};
