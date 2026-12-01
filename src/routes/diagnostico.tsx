import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import {
  resolveCommercialExperience,
  type CommercialExperienceState,
} from "@/config/leadMagnet";
import { QuizEngine } from "@/features/quiz/QuizEngine";

export const Route = createFileRoute("/diagnostico")({
  head: () => ({
    meta: [
      { title: "Diagnóstico Comercial — NC CRM | NC Intelligence" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DiagnosticoRoute,
});

function DiagnosticoRoute() {
  const [experience, setExperience] = useState<CommercialExperienceState>(() =>
    resolveCommercialExperience("", false)
  );
  const [checkedClient, setCheckedClient] = useState(false);

  useEffect(() => {
    const resolved = resolveCommercialExperience(
      window.location.search,
      import.meta.env.DEV
    );
    setExperience(resolved);
    setCheckedClient(true);
  }, []);

  if (!checkedClient) {
    return (
      <main className="min-h-[100dvh] bg-[#080808] text-white flex items-center justify-center px-4">
        <div className="text-center font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          Carregando diagnóstico...
        </div>
      </main>
    );
  }

  // Em produção (current_live), bloqueia o formulário de captura pessoal e orienta retorno seguro
  if (!experience.allowQuizRoute) {
    return (
      <main className="min-h-[100dvh] bg-[#080808] text-white flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full rounded-2xl nc-vsl-shell p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Diagnóstico em preparação
            </h1>
            <p className="mt-2 font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
              Esta etapa de qualificação ainda está em homologação. Você pode conhecer o NC CRM e solicitar seus 7 dias gratuitos diretamente na página principal.
            </p>
          </div>
          <a
            href="/"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-cta)] px-6 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white btn-interaction hover:bg-[var(--primary-cta-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para a página principal</span>
          </a>
        </div>
      </main>
    );
  }

  return <QuizEngine isPreviewMode={experience.isPreviewMode} />;
}
