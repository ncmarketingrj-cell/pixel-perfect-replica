import { persistedQuizProgressSchema, type PersistedQuizProgress } from "./schemas";

/**
 * Chave versionada exclusiva para progresso categórico NÃO PESSOAL em sessionStorage.
 * Dados pessoais da Etapa 5 (nome, loja, WhatsApp, e-mail, Instagram) NUNCA são gravados aqui.
 */
export const QUIZ_STORAGE_KEY = "nc-intelligence-quiz:v1";

export function loadQuizProgress(): PersistedQuizProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const validated = persistedQuizProgressSchema.safeParse(parsed);
    if (!validated.success) {
      window.sessionStorage.removeItem(QUIZ_STORAGE_KEY);
      return null;
    }
    return validated.data;
  } catch {
    return null;
  }
}

export function saveQuizProgress(progress: PersistedQuizProgress): void {
  if (typeof window === "undefined") return;
  try {
    const validated = persistedQuizProgressSchema.safeParse(progress);
    if (!validated.success) return;
    window.sessionStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(validated.data));
  } catch {
    // Storage indisponível (modo privado restrito ou quota excedida) — falha silenciosa segura
  }
}

export function clearQuizProgress(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(QUIZ_STORAGE_KEY);
  } catch {
    // Ignora caso sessionStorage esteja indisponível
  }
}
