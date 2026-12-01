import type {
  InventorySizeId,
  MonthlySalesId,
  PrimaryChallengeId,
  ProfessionalRoleId,
  QuizCategoricalAnswers,
  QuizCategoricalStepDefinition,
  QuizSegmentationSummary,
} from "./types";

export const STEP_1_ROLE: QuizCategoricalStepDefinition<
  "professional_role",
  ProfessionalRoleId
> = {
  step: 1,
  key: "professional_role",
  eyebrow: "Perfil na Operação",
  question: "Qual é a sua função na loja?",
  description: "Vamos conhecer um pouco sobre sua atuação.",
  options: [
    { id: "owner", label: "Proprietário" },
    { id: "partner", label: "Sócio" },
    { id: "manager_director", label: "Gerente ou diretor comercial" },
    { id: "salesperson", label: "Vendedor" },
    { id: "marketing", label: "Responsável pelo marketing" },
    { id: "other", label: "Outro" },
  ],
};

export const STEP_2_SALES: QuizCategoricalStepDefinition<
  "monthly_sales",
  MonthlySalesId
> = {
  step: 2,
  key: "monthly_sales",
  eyebrow: "Ritmo Comercial",
  question: "Quantos veículos sua loja vende, em média, por mês?",
  description: "Queremos entender o volume atual da sua operação.",
  options: [
    { id: "up_to_5", label: "Até 5 veículos" },
    { id: "6_to_10", label: "De 6 a 10 veículos" },
    { id: "11_to_20", label: "De 11 a 20 veículos" },
    { id: "21_to_40", label: "De 21 a 40 veículos" },
    { id: "41_to_70", label: "De 41 a 70 veículos" },
    { id: "over_70", label: "Mais de 70 veículos" },
    { id: "unknown", label: "Não sei informar" },
  ],
};

export const STEP_3_INVENTORY: QuizCategoricalStepDefinition<
  "inventory_size",
  InventorySizeId
> = {
  step: 3,
  key: "inventory_size",
  eyebrow: "Porte do Pátio",
  question: "Quantos veículos sua loja possui em estoque atualmente?",
  description: "Isso nos ajuda a compreender o porte da sua operação.",
  options: [
    { id: "up_to_10", label: "Até 10 veículos" },
    { id: "11_to_20", label: "De 11 a 20 veículos" },
    { id: "21_to_40", label: "De 21 a 40 veículos" },
    { id: "41_to_60", label: "De 41 a 60 veículos" },
    { id: "61_to_100", label: "De 61 a 100 veículos" },
    { id: "over_100", label: "Mais de 100 veículos" },
    { id: "unknown", label: "Não sei informar" },
  ],
};

export const STEP_4_CHALLENGE: QuizCategoricalStepDefinition<
  "primary_commercial_challenge",
  PrimaryChallengeId
> = {
  step: 4,
  key: "primary_commercial_challenge",
  eyebrow: "Prioridade Comercial",
  question: "Qual é o maior desafio comercial da sua loja atualmente?",
  description: "Selecione o desafio que mais representa sua realidade.",
  options: [
    {
      id: "slow_response",
      label: "Minha equipe demora para responder os compradores.",
    },
    {
      id: "many_leads_low_sales",
      label: "Recebo muitos leads, mas vendo pouco.",
    },
    {
      id: "qualification_difficulty",
      label: "Tenho dificuldade para qualificar os compradores.",
    },
    {
      id: "lost_followup",
      label: "Perco oportunidades por falta de follow-up.",
    },
    {
      id: "team_visibility",
      label: "Tenho dificuldade para acompanhar meus vendedores.",
    },
    {
      id: "disorganized_process",
      label: "Meu atendimento e minhas negociações são desorganizados.",
    },
    {
      id: "need_more_leads",
      label: "Preciso gerar mais oportunidades comerciais.",
    },
    {
      id: "scale_sales",
      label: "Quero aumentar minhas vendas e escalar minha operação.",
    },
  ],
};

export const CATEGORICAL_STEPS = [
  STEP_1_ROLE,
  STEP_2_SALES,
  STEP_3_INVENTORY,
  STEP_4_CHALLENGE,
] as const;

const CHALLENGE_RECOMMENDATIONS: Record<PrimaryChallengeId, string> = {
  slow_response:
    "Avaliar a cobertura do primeiro atendimento no WhatsApp e compreender como a inteligência artificial pode auxiliar a resposta inicial.",
  many_leads_low_sales:
    "Revisar a triagem comercial e a consistência do acompanhamento para aproveitar melhor os contatos que já chegam à loja.",
  qualification_difficulty:
    "Estruturar a coleta inicial de informações sobre veículo de interesse, entrada, forma de pagamento e carro na troca.",
  lost_followup:
    "Organizar as oportunidades em um funil comercial por etapas e estabelecer uma rotina clara de acompanhamento dos retornos.",
  team_visibility:
    "Centralizar o histórico das conversas e acompanhar os indicadores disponíveis no painel de gestão comercial da equipe.",
  disorganized_process:
    "Reunir conversas, dados do comprador e etapas da negociação em um único funil visual para dar previsibilidade ao time.",
  need_more_leads:
    "Antes de ampliar o investimento em aquisição de tráfego, estruturar o atendimento e o funil para extrair mais resultado dos contatos recebidos.",
  scale_sales:
    "Padronizar o primeiro atendimento com IA e organizar o funil para que a equipe comercial absorva mais negociações com contexto.",
};

function findLabel<TId extends string>(
  step: QuizCategoricalStepDefinition<
    "professional_role" | "monthly_sales" | "inventory_size" | "primary_commercial_challenge",
    TId
  >,
  id: TId | undefined
): string {
  if (!id) return "Não informado";
  return step.options.find((opt) => opt.id === id)?.label ?? "Não informado";
}

/**
 * Função pura de contextualização descritiva das respostas das etapas 1 a 4.
 * Não gera lead scoring numérico nem probabilidades fictícias.
 */
export function buildQuizSegmentation(
  answers: QuizCategoricalAnswers
): QuizSegmentationSummary {
  const challengeId = answers.primary_commercial_challenge ?? null;

  return {
    roleLabel: findLabel(STEP_1_ROLE, answers.professional_role),
    monthlySalesLabel: findLabel(STEP_2_SALES, answers.monthly_sales),
    inventorySizeLabel: findLabel(STEP_3_INVENTORY, answers.inventory_size),
    challengeLabel: findLabel(STEP_4_CHALLENGE, answers.primary_commercial_challenge),
    challengeId,
    practicalRecommendation: challengeId
      ? CHALLENGE_RECOMMENDATIONS[challengeId]
      : "Estruturar o atendimento inicial e organizar as etapas do funil comercial da loja.",
  };
}
