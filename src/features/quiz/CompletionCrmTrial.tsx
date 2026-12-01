import { useState } from "react";
import { CheckCircle2, FlaskConical, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { COMPLETION_CONFIG } from "@/config/completion";
import { trackEvent } from "@/lib/analytics";
import {
  buildQualifiedWhatsAppMessage,
  buildQualifiedWhatsAppUrl,
} from "./completionMessage";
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
  const [simulationOpen, setSimulationOpen] = useState(false);
  const previewMessage = buildQualifiedWhatsAppMessage(segmentation);

  const handleRequestTrial = () => {
    trackEvent(
      "whatsapp_qualified_click",
      {
        challenge: segmentation.challengeId,
        role: segmentation.roleLabel,
      },
      { isDemonstrative: isHomologation }
    );
    if (isHomologation) {
      setSimulationOpen(true);
    }
  };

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

      <div className="space-y-4 pt-2 border-t border-white/8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {isHomologation ? (
            <button
              type="button"
              onClick={handleRequestTrial}
              data-testid="completion-crm-trial-cta"
              aria-expanded={simulationOpen}
              className="inline-flex min-h-[52px] sm:min-h-[56px] items-center justify-center gap-2.5 rounded-xl bg-[var(--primary-cta)] px-7 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow btn-interaction hover:bg-[var(--primary-cta-hover)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0f] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>SOLICITAR MEUS 7 DIAS GRÁTIS</span>
            </button>
          ) : (
            <a
              href={buildQualifiedWhatsAppUrl(segmentation)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleRequestTrial}
              data-testid="completion-crm-trial-cta"
              className="inline-flex min-h-[52px] sm:min-h-[56px] items-center justify-center gap-2.5 rounded-xl bg-[var(--primary-cta)] px-7 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow btn-interaction hover:bg-[var(--primary-cta-hover)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0f] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>SOLICITAR MEUS 7 DIAS GRÁTIS</span>
            </a>
          )}

          {isHomologation && simulationOpen && (
            <button
              type="button"
              onClick={() => setSimulationOpen(false)}
              className="inline-flex min-h-[48px] sm:min-h-[56px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-mono font-medium text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span>Fechar simulação</span>
            </button>
          )}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          Atendimento com {COMPLETION_CONFIG.consultantName},{" "}
          {COMPLETION_CONFIG.consultantRole}.{" "}
          {isHomologation &&
            "(Em homologação: acionar o botão exibe a simulação local sem envio real ao WhatsApp.)"}
        </p>

        {isHomologation && simulationOpen && (
          <div
            role="region"
            aria-live="polite"
            aria-label="Simulação funcional da solicitação de teste no WhatsApp"
            data-testid="whatsapp-simulation-panel"
            className="nc-tab-enter rounded-xl border border-[var(--border-accent)] bg-[#09090c] p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-primary font-semibold">
                <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                <span>Simulação de homologação — sem envio externo</span>
              </div>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                Destino futuro: {COMPLETION_CONFIG.consultantName} ({COMPLETION_CONFIG.consultantRole})
              </span>
            </div>

            {/* Resumo categórico da qualificação */}
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">Função</span>
                <span className="font-medium text-white">{segmentation.roleLabel}</span>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">Vendas mensais</span>
                <span className="font-medium text-white">{segmentation.monthlySalesLabel}</span>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">Estoque</span>
                <span className="font-medium text-white">{segmentation.inventorySizeLabel}</span>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">Principal desafio</span>
                <span className="font-medium text-white">{segmentation.challengeLabel}</span>
              </div>
            </div>

            {/* Mensagem que seria encaminhada à Renata */}
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Mensagem comercial contextualizada que seria encaminhada à {COMPLETION_CONFIG.consultantName}
              </div>
              <pre className="whitespace-pre-wrap rounded-lg border border-white/8 bg-[#050507] p-3.5 font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
                {previewMessage}
              </pre>
            </div>

            {/* Confirmação explícita de ausência de envio */}
            <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Confirmação de segurança:</strong> nenhuma mensagem foi enviada, nenhum link externo de WhatsApp foi aberto e nenhum dado pessoal foi gravado ou transmitido.
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
