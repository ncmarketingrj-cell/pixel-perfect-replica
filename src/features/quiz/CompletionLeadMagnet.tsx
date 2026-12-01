import { CheckCircle2, Clock, ExternalLink, FileText } from "lucide-react";
import { isValidSafeExternalUrl } from "@/config/completion";
import { LEAD_MAGNET_CONFIG } from "@/config/leadMagnet";

export function CompletionLeadMagnet() {
  const safeAccessUrl =
    LEAD_MAGNET_CONFIG.status === "available"
      ? isValidSafeExternalUrl(LEAD_MAGNET_CONFIG.accessUrl, true)
      : null;

  const isAvailable = safeAccessUrl !== null;

  return (
    <section
      aria-labelledby="completion-magnet-heading"
      className="rounded-2xl border border-white/10 bg-[#101014] p-5 sm:p-6"
    >
      <div className="grid gap-5 sm:grid-cols-12 items-center">
        {/* Representação editorial / capa opcional */}
        <div className="sm:col-span-4">
          {LEAD_MAGNET_CONFIG.coverImageUrl ? (
            <img
              src={LEAD_MAGNET_CONFIG.coverImageUrl}
              alt={LEAD_MAGNET_CONFIG.title}
              className="w-full rounded-xl border border-white/10 object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="relative flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-white/8 bg-[#08080a] p-4 text-center"
            >
              <FileText className="h-8 w-8 text-primary mb-2" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                {LEAD_MAGNET_CONFIG.title}
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-primary">
                {isAvailable ? "Disponível" : "Em preparação"}
              </span>
            </div>
          )}
        </div>

        {/* Conteúdo & Disponibilidade */}
        <div className="sm:col-span-8 space-y-3.5">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-primary font-semibold">
              <span>Material Gratuito de Inteligência Comercial</span>
            </div>
            <h2
              id="completion-magnet-heading"
              className="mt-1 font-display text-lg sm:text-xl font-semibold text-white"
            >
              {LEAD_MAGNET_CONFIG.title} — {LEAD_MAGNET_CONFIG.subtitle}
            </h2>
            <p className="mt-1.5 font-sans text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {LEAD_MAGNET_CONFIG.supportCopy}
            </p>
          </div>

          <ul className="grid gap-1.5 sm:grid-cols-2 text-xs text-[var(--text-secondary)]">
            {LEAD_MAGNET_CONFIG.benefits.slice(0, 4).map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {isAvailable ? (
            <a
              href={safeAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Acessar material gratuito</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="space-y-2 pt-1">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 text-xs font-semibold uppercase tracking-wider text-white/60 cursor-not-allowed"
              >
                <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Material em preparação (Preview)</span>
              </button>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">
                O arquivo definitivo ainda não foi disponibilizado. A solicitação dos 7 dias gratuitos do NC CRM abaixo permanece independente.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
