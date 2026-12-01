import { QUIZ_ORIGINS, UTM_KEYS, type QuizOrigin, type UtmAttribution } from "./types";

/**
 * Módulo leve de atribuição de origem e UTMs (sem dependência de Zod),
 * permitindo code-splitting enxuto na landing page.
 */
const SAFE_UTM_VALUE_REGEX = /^[a-zA-Z0-9._\-\s/+]{1,64}$/;
const POTENTIAL_PII_PATTERN = /(@|\d{8,})/;

export function isValidAttributionParam(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 64) return false;
  if (!SAFE_UTM_VALUE_REGEX.test(trimmed)) return false;
  if (POTENTIAL_PII_PATTERN.test(trimmed)) return false;
  return true;
}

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
    if (raw && isValidAttributionParam(raw)) {
      utms[key] = raw.slice(0, 64);
    }
  }

  return { origin, utms };
}

/**
 * Gera a URL de entrada do quiz.
 * Em local_preview mantém preview=nc2; em produção (mandatory_quiz) usa apenas src=<origem>.
 */
export function buildQuizPreviewUrl(
  origin: QuizOrigin,
  _currentSearch = "",
  includePreviewParam = true
): string {
  const next = new URLSearchParams();
  if (includePreviewParam) {
    next.set("preview", "nc2");
  }
  next.set("src", origin);
  return `/diagnostico?${next.toString()}`;
}
