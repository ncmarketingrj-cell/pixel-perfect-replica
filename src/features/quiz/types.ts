/**
 * Tipos centrais do Motor Único de Quiz — NC Intelligence
 */

export const QUIZ_ORIGINS = [
  "header",
  "header_mobile",
  "hero",
  "vsl",
  "features",
  "ai_section",
  "lead_magnet",
  "final",
  "footer",
  "direct",
] as const;

export type QuizOrigin = (typeof QUIZ_ORIGINS)[number];

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmAttribution = Partial<Record<UtmKey, string | undefined>>;

export type ProfessionalRoleId =
  | "owner"
  | "partner"
  | "manager_director"
  | "salesperson"
  | "marketing"
  | "other";

export type MonthlySalesId =
  | "up_to_5"
  | "6_to_10"
  | "11_to_20"
  | "21_to_40"
  | "41_to_70"
  | "over_70"
  | "unknown";

export type InventorySizeId =
  | "up_to_10"
  | "11_to_20"
  | "21_to_40"
  | "41_to_60"
  | "61_to_100"
  | "over_100"
  | "unknown";

export type PrimaryChallengeId =
  | "slow_response"
  | "many_leads_low_sales"
  | "qualification_difficulty"
  | "lost_followup"
  | "team_visibility"
  | "disorganized_process"
  | "need_more_leads"
  | "scale_sales";

export type CategoricalQuestionKey =
  | "professional_role"
  | "monthly_sales"
  | "inventory_size"
  | "primary_commercial_challenge";

export interface QuizCategoricalAnswers {
  professional_role?: ProfessionalRoleId | undefined;
  monthly_sales?: MonthlySalesId | undefined;
  inventory_size?: InventorySizeId | undefined;
  primary_commercial_challenge?: PrimaryChallengeId | undefined;
}

/**
 * Dados de contato mantidos exclusivamente em memória React (NUNCA persistidos em storage/URL).
 */
export interface QuizContactData {
  fullName: string;
  storeName: string;
  whatsapp: string;
  email?: string | undefined;
  instagram?: string | undefined;
}

export type QuizStepNumber = 1 | 2 | 3 | 4 | 5;
export type QuizStatus = "in_progress" | "submitting" | "preview_completed";

export interface QuizOptionItem<TId extends string = string> {
  id: TId;
  label: string;
}

export interface QuizCategoricalStepDefinition<
  TKey extends CategoricalQuestionKey = CategoricalQuestionKey,
  TId extends string = string,
> {
  step: 1 | 2 | 3 | 4;
  key: TKey;
  eyebrow: string;
  question: string;
  description: string;
  options: readonly QuizOptionItem<TId>[];
}

export interface QuizSegmentationSummary {
  roleLabel: string;
  monthlySalesLabel: string;
  inventorySizeLabel: string;
  challengeLabel: string;
  challengeId: PrimaryChallengeId | null;
  practicalRecommendation: string;
}

export interface QuizSubmissionPayload {
  answers: Required<QuizCategoricalAnswers>;
  contact: QuizContactData;
  origin: QuizOrigin;
  utms: UtmAttribution;
  isSyntheticDemo: boolean;
}

export interface QuizSubmissionResult {
  status: "demo_only";
  isDemonstrative: true;
  referenceId: string;
  message: string;
}
