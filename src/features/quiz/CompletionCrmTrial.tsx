import { useState } from "react";
import { CheckCircle2, Eye, MessageCircle, Sparkles } from "lucide-react";
import { COMPLETION_CONFIG } from "@/config/completion";
import { buildQualifiedWhatsAppMessage } from "./completionMessage";
import type { QuizSegmentationSummary } from "./types";

interface CompletionCrmTrialProps {
  segmentation: QuizSegmentationSummary;
  isHomologation?: boolean;
}

const CONFIRMED_CRM_CAPABILITIES = [
  "Primeiro atendimento com inteligência artificial no WhatsApp",
  "Qualificação comercial com coleta de entrada, troca e pagamento",
  "Organização das oportunidades em funil Kanban visual",
  "Gestão das informações comerciais da loja em um só painel",
  "Transferência contextualizada para o vendedor negociar",
] as const;

export function CompletionCrmTrial({
  segmentation,
  isHomologation = true,
}: CompletionCrmTrialProps) {
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const previewMessage = buildQualifiedWhatsAppMessage(segmentation);

  return (
    <section
      aria-labelledby="completion-crm-heading"
      className="relative overflow-hidden rounded-2xl nc-vsl-shell p-6 sm:p-8 space-y-6"
    >
      <div className="h-px w-full nc-hairline-top absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-primary/12 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.08em] text-white font-semibold">
          <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>7 DIAS GRATUITOS DE NC CRM</span>
        </div>

        <h2
          id="completion-crm-heading"
          className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-[1.12]"
        >
          Sua IA atende.{" "}
          <span className="text-primary">Seu vendedor negocia. Sua loja vende.</span>
        </h2>

        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Agora que você identificou uma prioridade para sua operação, conheça como o NC CRM com inteligência artificial pode ajudar sua equipe a organizar o atendimento e preparar melhores oportunidades comerciais.
        </p>
      </div>

      <ul className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-[13px] text-[var(--text-secondary)]">
        {CONFIRMED_CRM_CAPABILITIES.map((cap) => (
          <li key={cap} className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>{cap}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-3 pt-2 border-t border-white/8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            disabled={isHomologation}
            aria-disabled={isHomologation}
            onClick={() => {
              if (isHomologation) setShowMessagePreview(true);
            }}
            className={`inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-xl px-7 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow transition-all ${
              isHomologation
                ? "bg-[var(--primary-cta)]/80 cursor-not-allowed"
                : "bg-[var(--primary-cta)] hover:bg-[var(--primary-cta-hover)] cursor-pointer"
            }`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>SOLICITAR MEUS 7 DIAS GRÁTIS</span>
          </button>

          {isHomologation && (
            <button
              type="button"
              onClick={() => setShowMessagePreview((prev) => !prev)}
              className="inline-flex h-12 sm:h-14 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-mono font-medium text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <Eye className="h-4 w-4 text-primary shrink-0" />
              <span>
                {showMessagePreview
                  ? "Ocultar mensagem"
                  : "Inspecionar mensagem WhatsApp"}
              </span>
            </button>
          )}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          Atendimento com {COMPLETION_CONFIG.consultantName},{" "}
          {COMPLETION_CONFIG.consultantRole}.{" "}
          {isHomologation &&
            "(Em homologação: envio real ao WhatsApp desativado nesta fase.)"}
        </p>

        {isHomologation && showMessagePreview && (
          <div
            aria-label="Pré-visualização local da mensagem de WhatsApp"
            className="rounded-xl border border-white/10 bg-[#08080a] p-4 space-y-2"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
              Preview local da mensagem contextualizada (sem envio)
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
              {previewMessage}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
