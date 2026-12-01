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

export interface ChallengeRecommendationDetail {
  priorityTitle: string;
  context: string;
  actions: readonly [string, string, string];
  crmConnection: string;
  nextStep: string;
}

export const CHALLENGE_RECOMMENDATION_DETAILS: Record<
  PrimaryChallengeId,
  ChallengeRecommendationDetail
> = {
  slow_response: {
    priorityTitle: "Melhorar a velocidade e a cobertura do primeiro atendimento.",
    context:
      "Quando o comprador demora para receber uma resposta inicial, a atenção tende a se dispersar para outras opções do mercado.",
    actions: [
      "Avaliar o tempo de resposta da equipe.",
      "Definir responsabilidades para horários de menor cobertura.",
      "Padronizar a coleta inicial de informações.",
    ],
    crmConnection:
      "A inteligência artificial pode auxiliar o primeiro atendimento e preparar o contexto para a equipe comercial.",
    nextStep:
      "Estruturar um primeiro atendimento imediato conectado ao WhatsApp antes da passagem para o vendedor.",
  },
  many_leads_low_sales: {
    priorityTitle: "Melhorar o aproveitamento das oportunidades existentes.",
    context:
      "Gerar volume de contatos sem acompanhamento estruturado reduz a conversão dos compradores que já chegam à loja.",
    actions: [
      "Acompanhar as etapas da negociação.",
      "Identificar contatos sem continuidade.",
      "Avaliar a qualidade da qualificação inicial.",
    ],
    crmConnection:
      "O NC CRM pode auxiliar na organização e visualização das oportunidades comerciais.",
    nextStep:
      "Centralizar cada lead em um funil por etapas para enxergar onde as negociações estão parando.",
  },
  qualification_difficulty: {
    priorityTitle: "Estruturar a coleta de informações comerciais.",
    context:
      "Sem levantar os dados essenciais logo no início, o vendedor gasta tempo repetindo perguntas básicas antes de negociar.",
    actions: [
      "Identificar o veículo de interesse.",
      "Levantar condições de pagamento e entrada.",
      "Verificar possibilidade de veículo usado na troca.",
    ],
    crmConnection:
      "A inteligência artificial pode auxiliar a coleta inicial dessas informações e entregar contexto ao vendedor.",
    nextStep:
      "Padronizar a triagem inicial no WhatsApp para que a equipe comercial receba a ficha já contextualizada.",
  },
  lost_followup: {
    priorityTitle: "Organizar a continuidade das negociações.",
    context:
      "Sem visibilidade clara de quem precisa de retorno, compradores interessados acabam esquecidos no meio do atendimento diário.",
    actions: [
      "Definir uma rotina de acompanhamento.",
      "Identificar oportunidades sem retorno.",
      "Organizar responsabilidades e próximos contatos.",
    ],
    crmConnection:
      "O funil do NC CRM pode auxiliar na visualização das oportunidades que precisam de acompanhamento.",
    nextStep:
      "Acompanhar diariamente as colunas do funil para priorizar contatos em aberto e retornos pendentes.",
  },
  team_visibility: {
    priorityTitle: "Aumentar a visibilidade da operação comercial.",
    context:
      "Quando os atendimentos ficam dispersos em aparelhos individuais, o gestor perde clareza sobre o andamento real das vendas.",
    actions: [
      "Organizar responsabilidades.",
      "Acompanhar a evolução das negociações.",
      "Revisar os indicadores efetivamente disponíveis.",
    ],
    crmConnection:
      "O painel de gestão do NC CRM pode auxiliar no acompanhamento das informações comerciais.",
    nextStep:
      "Reunir o histórico de conversas e as oportunidades da equipe em um único painel compartilhado.",
  },
  disorganized_process: {
    priorityTitle: "Centralizar informações e oportunidades.",
    context:
      "Informações espalhadas entre conversas e anotações manuais geram retrabalho e falhas na passagem de bastão.",
    actions: [
      "Evitar informações dispersas entre diferentes canais.",
      "Estabelecer etapas claras de atendimento.",
      "Organizar o contexto das negociações.",
    ],
    crmConnection:
      "O CRM pode auxiliar na centralização e organização das informações relevantes.",
    nextStep:
      "Adotar um fluxo único do primeiro contato ao atendimento humano com registro na ficha da oportunidade.",
  },
  need_more_leads: {
    priorityTitle: "Preparar a operação para aproveitar novos compradores.",
    context:
      "Ampliar o volume de contatos exige que o atendimento e o funil estejam prontos para responder e acompanhar cada interessado.",
    actions: [
      "Avaliar a estratégia de aquisição.",
      "Verificar a capacidade de atendimento.",
      "Estruturar o acompanhamento das novas oportunidades.",
    ],
    crmConnection:
      "O CRM pode ajudar a organizar os leads recebidos e estruturar o atendimento da equipe comercial.",
    nextStep:
      "Garantir que os contatos recebidos pela loja sejam atendidos e organizados antes de escalar o investimento.",
  },
  scale_sales: {
    priorityTitle: "Estruturar processos comerciais replicáveis.",
    context:
      "Crescer em volume de vendas depende de dividir bem o atendimento inicial da negociação conduzida pelo vendedor.",
    actions: [
      "Padronizar o atendimento inicial.",
      "Definir responsabilidades entre atendimento e negociação.",
      "Melhorar a organização das oportunidades.",
    ],
    crmConnection:
      "O NC CRM com IA pode auxiliar uma operação comercial mais estruturada.",
    nextStep:
      "Conectar o atendimento inicial com IA ao funil da equipe para ganhar consistência comercial.",
  },
};

export function getChallengeRecommendation(
  challengeId: PrimaryChallengeId | null
): ChallengeRecommendationDetail {
  if (!challengeId) {
    return CHALLENGE_RECOMMENDATION_DETAILS.disorganized_process;
  }
  return CHALLENGE_RECOMMENDATION_DETAILS[challengeId];
}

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
  const recommendation = getChallengeRecommendation(challengeId);

  return {
    roleLabel: findLabel(STEP_1_ROLE, answers.professional_role),
    monthlySalesLabel: findLabel(STEP_2_SALES, answers.monthly_sales),
    inventorySizeLabel: findLabel(STEP_3_INVENTORY, answers.inventory_size),
    challengeLabel: findLabel(STEP_4_CHALLENGE, answers.primary_commercial_challenge),
    challengeId,
    practicalRecommendation: recommendation.crmConnection,
  };
}
