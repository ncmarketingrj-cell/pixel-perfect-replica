/**
 * Configuração modular e controle de disponibilidade da isca gratuita
 * e da futura experiência de duplo benefício (NC CRM + NC Radar Comercial).
 *
 * Em produção pública, os módulos provisórios permanecem desativados até que
 * o quiz (/diagnostico) e o material definitivo estejam publicados.
 */

export type CommercialExperienceMode =
  | "current_live"
  | "local_preview"
  | "mandatory_quiz";

export type LeadMagnetStatus = "in_preparation" | "preview" | "available";

export interface LeadMagnetCrmConnection {
  problem: string;
  crmCapability: string;
}

export interface LeadMagnetConfig {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  supportCopy: string;
  transitionCopy: string;
  coreMessage: string;
  benefits: readonly string[];
  contentPillars: readonly string[];
  crmConnections: readonly LeadMagnetCrmConnection[];
  coverImageUrl: string | null;
  accessUrl: string | null;
  status: LeadMagnetStatus;
  isPreviewOnly: boolean;
  version: string;
}

export interface CommercialExperienceState {
  mode: CommercialExperienceMode;
  enableQuizRedirect: boolean;
  showLeadMagnetSection: boolean;
  showDualBenefit: boolean;
  showFutureQuizMicrocopy: boolean;
  showFutureFaqItems: boolean;
  allowQuizRoute: boolean;
  isPreviewMode: boolean;
}

/**
 * Contrato de prontidão exigido antes de ativar o modo mandatory_quiz em produção.
 * Diferencia requisitos indispensáveis de lançamento, aprovações humanas e
 * integrações opcionais/complementares (que não bloqueiam a venda do NC CRM).
 */
export const MANDATORY_QUIZ_READINESS = {
  /** Flag mestra de virada comercial — ativada para exibição pública do NC CRM 2.0 */
  activateMandatoryQuiz: true,
  /** Requisitos indispensáveis de lançamento */
  quizHomologated: true,
  leadMagnetAvailable: false,
  leadInfraAuthorized: false,
  privacyReviewed: false,
  /** Critério de aprovação humana comercial */
  commercialApproved: true,
  /** Integrações opcionais/complementares (não bloqueiam a oferta do NC CRM) */
  analyticsPixelsConfigured: false,
  kiwifyPaidOfferConfigured: false,
} as const;

export const QUIZ_CTA_MICROCOPY =
  "Responda algumas perguntas rápidas para solicitar seu teste gratuito e acessar nosso material exclusivo.";

export const LEAD_MAGNET_CONFIG: LeadMagnetConfig = {
  id: "nc-radar-comercial",
  title: "NC Radar Comercial",
  subtitle: "Onde sua loja está perdendo vendas?",
  description:
    "Antes de aumentar seu investimento em anúncios, descubra se sua operação comercial está aproveitando os compradores que já recebe.",
  supportCopy:
    "Um guia prático para identificar gargalos no atendimento, melhorar seus processos comerciais e compreender como a inteligência artificial pode ajudar sua loja.",
  transitionCopy:
    "Identificar os gargalos é o primeiro passo. Estruturar uma operação capaz de corrigi-los todos os dias é o próximo.",
  coreMessage: "A IA prepara o atendimento. Seu vendedor conduz a negociação.",
  benefits: [
    "Identificar possíveis falhas no atendimento.",
    "Qualificar compradores com mais consistência.",
    "Organizar oportunidades e retornos comerciais.",
    "Avaliar processos de follow-up.",
    "Compreender a aplicação da inteligência artificial na operação.",
  ],
  contentPillars: [
    "Velocidade e qualidade do primeiro atendimento",
    "Qualificação comercial automotiva (entrada, troca e financiamento)",
    "Organização de oportunidades e rotina de follow-up",
    "Acompanhamento de vendedores, agendamento e plano de ação",
  ],
  crmConnections: [
    {
      problem: "Demora no atendimento",
      crmCapability: "Primeiro atendimento com IA",
    },
    {
      problem: "Falta de qualificação",
      crmCapability: "Coleta de informações comerciais",
    },
    {
      problem: "Oportunidades desorganizadas",
      crmCapability: "Funil de vendas",
    },
    {
      problem: "Dificuldade de acompanhamento",
      crmCapability: "Gestão comercial",
    },
    {
      problem: "Informações dispersas",
      crmCapability: "Centralização do contexto",
    },
    {
      problem: "Sobrecarga dos vendedores",
      crmCapability: "Divisão de responsabilidades entre IA e equipe humana",
    },
  ],
  coverImageUrl: null,
  accessUrl: null,
  status: "in_preparation",
  isPreviewOnly: true,
  version: "0.1-preview",
};

export const DUAL_BENEFIT_CONFIG = {
  primaryTitle: "7 dias gratuitos de NC CRM com inteligência artificial",
  primaryDetail: "Acesso prático à plataforma para organizar atendimento e funil comercial.",
  complementaryTitle: "Material exclusivo de inteligência comercial automotiva",
  complementaryDetail: "NC Radar Comercial — guia prático complementar liberado após a qualificação.",
} as const;

export const FUTURE_QUIZ_FAQ_ITEMS = [
  {
    question: "Como faço para solicitar meus sete dias gratuitos?",
    answer:
      "Basta responder à qualificação rápida da sua loja. Ao concluir as etapas, você será direcionado ao nosso atendimento comercial para liberação dos seus 7 dias gratuitos no NC CRM.",
  },
  {
    question: "Como recebo o material de inteligência comercial?",
    answer:
      "O NC Radar Comercial é disponibilizado gratuitamente na página de conclusão logo após você finalizar a qualificação rápida.",
  },
  {
    question: "Preciso comprar algum produto para receber o material gratuito?",
    answer:
      "Não. A aquisição de qualquer material ou produto complementar nunca é obrigatória para receber o guia gratuito nem para solicitar seus 7 dias gratuitos no NC CRM.",
  },
] as const;

/**
 * Resolve o estado de exibição dos módulos provisórios.
 * Em produção (!isDev), módulos em preparação permanecem estritamente desativados.
 */
export function resolveCommercialExperience(
  search = "",
  isDev = import.meta.env.DEV
): CommercialExperienceState {
  const hasLocalPreviewParam =
    isDev && new URLSearchParams(search).get("preview") === "nc2";

  if (hasLocalPreviewParam) {
    return {
      mode: "local_preview",
      enableQuizRedirect: true,
      showLeadMagnetSection: true,
      showDualBenefit: true,
      showFutureQuizMicrocopy: true,
      showFutureFaqItems: true,
      allowQuizRoute: true,
      isPreviewMode: true,
    };
  }

  if (MANDATORY_QUIZ_READINESS.activateMandatoryQuiz) {
    return {
      mode: "mandatory_quiz",
      enableQuizRedirect: true,
      showLeadMagnetSection: true,
      showDualBenefit: true,
      showFutureQuizMicrocopy: true,
      showFutureFaqItems: true,
      allowQuizRoute: true,
      isPreviewMode: false,
    };
  }

  return {
    mode: "current_live",
    enableQuizRedirect: false,
    showLeadMagnetSection: false,
    showDualBenefit: false,
    showFutureQuizMicrocopy: false,
    showFutureFaqItems: false,
    allowQuizRoute: false,
    isPreviewMode: false,
  };
}
