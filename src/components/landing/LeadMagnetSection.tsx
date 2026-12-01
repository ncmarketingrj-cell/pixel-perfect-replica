import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from "lucide-react";
import { DUAL_BENEFIT_CONFIG, LEAD_MAGNET_CONFIG } from "@/config/leadMagnet";
import { buildQuizPreviewUrl } from "@/features/quiz/attribution";
import { useInView } from "@/hooks/use-in-view";

interface DualBenefitSummaryProps {
  className?: string;
}

/**
 * Composição reutilizável do duplo benefício, mantendo o NC CRM (7 dias grátis)
 * como prioridade absoluta e o material gratuito como incentivo complementar.
 */
export function DualBenefitSummary({ className = "" }: DualBenefitSummaryProps) {
  return (
    <div
      className={`grid gap-3 sm:grid-cols-2 text-left ${className}`}
      aria-label="Resumo dos benefícios"
    >
      <div className="rounded-xl border border-[var(--border-accent)] bg-[#141418] p-4">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-primary font-semibold">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>Benefício Principal</span>
        </div>
        <h4 className="mt-1.5 font-display text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {DUAL_BENEFIT_CONFIG.primaryTitle}
        </h4>
        <p className="mt-1 font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
          {DUAL_BENEFIT_CONFIG.primaryDetail}
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#101013] p-4">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)] font-semibold">
          <Compass className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>Incentivo Complementar</span>
        </div>
        <h4 className="mt-1.5 font-display text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {DUAL_BENEFIT_CONFIG.complementaryTitle}
        </h4>
        <p className="mt-1 font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
          {DUAL_BENEFIT_CONFIG.complementaryDetail}
        </p>
      </div>
    </div>
  );
}

interface LeadMagnetSectionProps {
  isPreviewMode?: boolean;
}

export function LeadMagnetSection({ isPreviewMode = false }: LeadMagnetSectionProps) {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const [quizHref, setQuizHref] = useState("/diagnostico?preview=nc2&src=lead_magnet");

  useEffect(() => {
    if (isPreviewMode && typeof window !== "undefined") {
      setQuizHref(buildQuizPreviewUrl("lead_magnet", window.location.search));
    }
  }, [isPreviewMode]);

  return (
    <section
      ref={ref}
      id="material-gratuito"
      className="relative border-t border-white/8 bg-[#0b0b0d] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1536px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Cabeçalho Comercial */}
        <div className="mx-auto max-w-3xl text-center">
          <div className={`reveal-init stagger-delay-1 ${isInView ? "reveal-visible" : ""}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1 text-[11px] font-mono tracking-wide text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span>EXCLUSIVO PARA LOJISTAS DE VEÍCULOS</span>
              {isPreviewMode && (
                <span className="ml-1 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] text-primary">
                  PREVIEW LOCAL
                </span>
              )}
            </div>
          </div>

          <h2
            className={`mt-4 font-display font-semibold text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.025em] text-white reveal-init stagger-delay-2 ${
              isInView ? "reveal-visible" : ""
            }`}
          >
            Quantas oportunidades sua loja pode estar{" "}
            <span className="text-primary">perdendo todos os dias?</span>
          </h2>

          <p
            className={`mt-4 font-sans text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] reveal-init stagger-delay-3 ${
              isInView ? "reveal-visible" : ""
            }`}
          >
            {LEAD_MAGNET_CONFIG.description}
          </p>
        </div>

        {/* Composição Editorial Assimétrica */}
        <div className="mt-12 sm:mt-14 grid items-start gap-8 lg:grid-cols-12 xl:gap-10">
          {/* Coluna Esquerda: Representação Conceitual Provisória (CSS/SVG leve, sem dados fictícios) */}
          <div
            className={`min-w-0 lg:col-span-5 reveal-init stagger-delay-2 ${
              isInView ? "reveal-visible" : ""
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl nc-vsl-shell p-6 sm:p-8">
              <div className="h-px w-full nc-hairline-top absolute inset-x-0 top-0" aria-hidden="true" />

              {/* Ilustração SVG conceitual de Radar Comercial (estritamente ilustrativa) */}
              <div
                aria-hidden="true"
                className="relative mx-auto flex aspect-[4/3] w-full max-w-sm items-center justify-center rounded-xl border border-white/8 bg-[#08080a] overflow-hidden"
              >
                <svg
                  viewBox="0 0 320 240"
                  className="h-full w-full opacity-85"
                  fill="none"
                >
                  <defs>
                    <radialGradient id="ncRadarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#EF4045" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#EF4045" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="160" cy="120" r="96" fill="url(#ncRadarGlow)" />
                  <circle cx="160" cy="120" r="88" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <circle cx="160" cy="120" r="60" stroke="rgba(255,255,255,0.10)" strokeWidth="1" strokeDasharray="3 4" />
                  <circle cx="160" cy="120" r="32" stroke="rgba(239,64,69,0.45)" strokeWidth="1.2" />
                  <line x1="56" y1="120" x2="264" y2="120" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <line x1="160" y1="20" x2="160" y2="220" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <circle cx="160" cy="120" r="4.5" fill="#EF4045" />
                  <circle cx="204" cy="86" r="3" fill="#FFFFFF" fillOpacity="0.85" />
                  <circle cx="122" cy="154" r="3" fill="#EF4045" fillOpacity="0.9" />
                  <circle cx="212" cy="150" r="2.5" fill="#FFFFFF" fillOpacity="0.65" />
                </svg>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-white/10 bg-[#101014]/90 px-3 py-2 backdrop-blur-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                    {LEAD_MAGNET_CONFIG.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Guia Provisório
                  </span>
                </div>
              </div>

              {/* Título & Apoio do Material */}
              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                  Material Gratuito Complementar
                </div>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {LEAD_MAGNET_CONFIG.title} — {LEAD_MAGNET_CONFIG.subtitle}
                </h3>
                <p className="mt-2.5 font-sans text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {LEAD_MAGNET_CONFIG.supportCopy}
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Benefícios + Conexão Estratégica com NC CRM + Duplo Benefício */}
          <div
            className={`min-w-0 lg:col-span-7 flex flex-col gap-6 reveal-init stagger-delay-3 ${
              isInView ? "reveal-visible" : ""
            }`}
          >
            {/* Benefícios Previstos */}
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                O que você vai avaliar na sua operação comercial
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {LEAD_MAGNET_CONFIG.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conexão Estratégica entre Isca e NC CRM */}
            <div className="rounded-2xl border border-white/10 bg-[#0e0e12] p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                <Layers className="h-3.5 w-3.5 shrink-0" />
                <span>Do diagnóstico à operação diária</span>
              </div>
              <p className="mt-2 font-display text-base sm:text-lg font-semibold text-white leading-snug">
                {LEAD_MAGNET_CONFIG.transitionCopy}
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {LEAD_MAGNET_CONFIG.crmConnections.map((item) => (
                  <div
                    key={item.problem}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#131317] px-3.5 py-2.5 text-xs"
                  >
                    <span className="text-[var(--text-muted)]">{item.problem}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="font-medium text-white text-right">
                      {item.crmCapability}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs font-medium text-white/90">
                {LEAD_MAGNET_CONFIG.coreMessage}
              </p>
            </div>

            {/* Duplo Benefício (CRM Principal + Isca Complementar) */}
            <DualBenefitSummary />

            {/* CTA da Isca: navega para /diagnostico exclusivamente em preview local */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              {isPreviewMode ? (
                <a
                  href={quizHref}
                  className="inline-flex h-12 sm:h-13 items-center justify-center gap-2 rounded-xl bg-[var(--primary-cta)] px-6 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow btn-interaction hover:bg-[var(--primary-cta-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0d]"
                >
                  <span>QUERO LIBERAR MEUS BENEFÍCIOS</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex h-12 sm:h-13 items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--primary-cta)]/60 px-6 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white/85 cursor-not-allowed"
                >
                  <span>QUERO LIBERAR MEUS BENEFÍCIOS</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              )}
              <span className="text-xs font-mono text-[var(--text-muted)]">
                [Preview local] Homologação do quiz em /diagnostico (sem captura real).
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
