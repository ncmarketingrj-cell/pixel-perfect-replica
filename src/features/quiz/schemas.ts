import { z } from "zod";
import { QUIZ_ORIGINS, UTM_KEYS, type QuizOrigin, type UtmAttribution } from "./types";

export const professionalRoleSchema = z.enum([
  "owner",
  "partner",
  "manager_director",
  "salesperson",
  "marketing",
  "other",
]);

export const monthlySalesSchema = z.enum([
  "up_to_5",
  "6_to_10",
  "11_to_20",
  "21_to_40",
  "41_to_70",
  "over_70",
  "unknown",
]);

export const inventorySizeSchema = z.enum([
  "up_to_10",
  "11_to_20",
  "21_to_40",
  "41_to_60",
  "61_to_100",
  "over_100",
  "unknown",
]);

export const primaryChallengeSchema = z.enum([
  "slow_response",
  "many_leads_low_sales",
  "qualification_difficulty",
  "lost_followup",
  "team_visibility",
  "disorganized_process",
  "need_more_leads",
  "scale_sales",
]);

export function formatWhatsAppMask(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function isValidBrazilianPhoneStructure(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) return false;
  const ddd = parseInt(digits.slice(0, 2), 10);
  if (Number.isNaN(ddd) || ddd < 11 || ddd > 99) return false;
  // Rejeita sequências triviais idênticas (ex: 11111111111)
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

export function normalizeInstagramHandle(value: string): string {
  const trimmed = value.trim().replace(/\s+/g, "");
  if (!trimmed) return "";
  const cleaned = trimmed
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/\/.*$/, "")
    .replace(/^@+/, "");
  return cleaned ? `@${cleaned}` : "";
}

export const contactStepSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo (mínimo 3 caracteres).")
    .max(100, "O nome pode ter no máximo 100 caracteres."),
  storeName: z
    .string()
    .trim()
    .min(2, "Informe o nome da sua loja ou revenda.")
    .max(100, "O nome da loja pode ter no máximo 100 caracteres."),
  whatsapp: z
    .string()
    .trim()
    .refine(
      isValidBrazilianPhoneStructure,
      "Informe um WhatsApp com DDD válido (10 ou 11 dígitos)."
    ),
  email: z
    .string()
    .trim()
    .max(120, "O e-mail pode ter no máximo 120 caracteres.")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Informe um endereço de e-mail válido ou deixe em branco."
    )
    .optional(),
  instagram: z
    .string()
    .trim()
    .max(60, "O Instagram pode ter no máximo 60 caracteres.")
    .transform((val) => normalizeInstagramHandle(val))
    .optional(),
});

export type ContactFormValues = z.input<typeof contactStepSchema>;

export const persistedQuizProgressSchema = z.object({
  version: z.literal(1),
  step: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  answers: z.object({
    professional_role: professionalRoleSchema.optional(),
    monthly_sales: monthlySalesSchema.optional(),
    inventory_size: inventorySizeSchema.optional(),
    primary_commercial_challenge: primaryChallengeSchema.optional(),
  }),
  origin: z.enum(QUIZ_ORIGINS),
  utms: z
    .object({
      utm_source: z.string().max(64).optional(),
      utm_medium: z.string().max(64).optional(),
      utm_campaign: z.string().max(64).optional(),
      utm_content: z.string().max(64).optional(),
      utm_term: z.string().max(64).optional(),
    })
    .default({}),
});

export type PersistedQuizProgress = z.infer<typeof persistedQuizProgressSchema>;

const SAFE_UTM_VALUE_REGEX = /^[a-zA-Z0-9._\-\s/+]{1,64}$/;

export function sanitizeAttributionFromSearch(search: string): {
  origin: QuizOrigin;
  utms: UtmAttribution;
} {
  const params = new URLSearchParams(search);
  const rawOrigin = params.get("src") ?? params.get("origin") ?? "";
  const origin: QuizOrigin = (QUIZ_ORIGINS as readonly string[]).includes(rawOrigin)
    ? (rawOrigin as QuizOrigin)
    : "direct";

  const utms: UtmAttribution = {};
  for (const key of UTM_KEYS) {
    const raw = params.get(key)?.trim();
    if (raw && SAFE_UTM_VALUE_REGEX.test(raw)) {
      utms[key] = raw.slice(0, 64);
    }
  }

  return { origin, utms };
}

export function buildQuizPreviewUrl(origin: QuizOrigin, currentSearch = ""): string {
  const { utms } = sanitizeAttributionFromSearch(currentSearch);
  const next = new URLSearchParams();
  next.set("preview", "nc2");
  next.set("src", origin);
  for (const key of UTM_KEYS) {
    const value = utms[key];
    if (value) next.set(key, value);
  }
  return `/diagnostico?${next.toString()}`;
}
