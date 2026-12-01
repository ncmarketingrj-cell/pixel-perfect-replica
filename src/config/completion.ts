/**
 * Configuração modular da experiência de conclusão do quiz (/diagnostico)
 * e preparação desacoplada para futura oferta complementar na Kiwify.
 */

export interface KiwifyPaidOfferConfig {
  enabled: boolean;
  provider: "kiwify";
  productId: string | null;
  title: string;
  subtitle: string;
  description: string;
  benefits: readonly string[];
  coverImageUrl: string | null;
  price: string | null;
  checkoutUrl: string | null;
}

export const COMPLETION_CONFIG = {
  consultantName: "Renata",
  consultantRole: "consultora NC CRM",
  paidOffer: {
    enabled: false,
    provider: "kiwify",
    productId: null,
    title: "",
    subtitle: "",
    description: "",
    benefits: [],
    coverImageUrl: null,
    price: null,
    checkoutUrl: null,
  } satisfies KiwifyPaidOfferConfig,
} as const;

/**
 * Valida URLs de configuração externa (ex.: checkout Kiwify).
 * Aceita estritamente https:// (e opcionalmente caminhos relativos locais para material próprio)
 * e rejeita esquemas inseguros (javascript:, data:, vbscript:) ou parâmetros com PII óbvio.
 */
export function isValidSafeExternalUrl(
  url: string | null | undefined,
  allowRelative = false
): string | null {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    const lowerSearch = parsed.search.toLowerCase();
    if (
      lowerSearch.includes("email=") ||
      lowerSearch.includes("whatsapp=") ||
      lowerSearch.includes("phone=") ||
      lowerSearch.includes("telefone=")
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isPaidOfferActive(offer: KiwifyPaidOfferConfig): boolean {
  if (!offer.enabled) return false;
  return isValidSafeExternalUrl(offer.checkoutUrl, false) !== null;
}
