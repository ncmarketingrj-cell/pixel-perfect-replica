import { CheckCircle2, ExternalLink } from "lucide-react";
import {
  COMPLETION_CONFIG,
  isPaidOfferActive,
  isValidSafeExternalUrl,
  type KiwifyPaidOfferConfig,
} from "@/config/completion";

interface CompletionPaidOfferProps {
  offer?: KiwifyPaidOfferConfig;
}

/**
 * Módulo independente da futura oferta complementar hospedada na Kiwify.
 * Permanece completamente oculto enquanto `enabled: false` ou sem URL segura válida.
 */
export function CompletionPaidOffer({
  offer = COMPLETION_CONFIG.paidOffer,
}: CompletionPaidOfferProps) {
  if (!isPaidOfferActive(offer)) {
    return null;
  }

  const safeCheckoutUrl = isValidSafeExternalUrl(offer.checkoutUrl, false);
  if (!safeCheckoutUrl) {
    return null;
  }

  return (
    <section
      aria-labelledby="completion-paid-offer-heading"
      className="rounded-2xl border border-white/10 bg-[#101014] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
          Recurso Complementar Opcional
        </span>
        {offer.price && (
          <span className="font-display text-sm font-semibold text-white">
            {offer.price}
          </span>
        )}
      </div>

      <div>
        <h2
          id="completion-paid-offer-heading"
          className="font-display text-lg sm:text-xl font-semibold text-white"
        >
          {offer.title}
        </h2>
        {offer.subtitle && (
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            {offer.subtitle}
          </p>
        )}
        {offer.description && (
          <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
            {offer.description}
          </p>
        )}
      </div>

      {offer.benefits.length > 0 && (
        <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
          {offer.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      )}

      <a
        href={safeCheckoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/6 px-5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>Conhecer material complementar</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
