import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowLeft, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import ncLogo from "@/assets/nc-logo-optimized.webp";
import { DualBenefitSummary } from "@/components/landing/DualBenefitSummary";
import {
  buildQuizSegmentation,
  CATEGORICAL_STEPS,
} from "./questions";
import { sanitizeAttributionFromSearch } from "./attribution";
import {
  clearQuizProgress,
  loadQuizProgress,
  saveQuizProgress,
} from "./storage";
import {
  defaultQuizSubmissionAdapter,
  type LeadSubmissionPort,
} from "./submissionAdapter";
import { QuizProgress } from "./QuizProgress";
import { QuizOption } from "./QuizOption";
import { QuizContactStep } from "./QuizContactStep";
import { QuizCompletionView } from "./QuizCompletionView";
import type {
  CategoricalQuestionKey,
  QuizCategoricalAnswers,
  QuizContactData,
  QuizOrigin,
  QuizStatus,
  QuizStepNumber,
  QuizSubmissionResult,
  UtmAttribution,
} from "./types";

interface QuizState {
  step: QuizStepNumber;
  answers: QuizCategoricalAnswers;
  status: QuizStatus;
  isAdvancing: boolean;
  origin: QuizOrigin;
  utms: UtmAttribution;
  submissionResult: QuizSubmissionResult | null;
}

type QuizAction =
  | {
      type: "HYDRATE";
      payload: {
        step: QuizStepNumber;
        answers: QuizCategoricalAnswers;
        origin: QuizOrigin;
        utms: UtmAttribution;
      };
    }
  | {
      type: "SELECT_OPTION";
      key: CategoricalQuestionKey;
      value: string;
    }
  | { type: "ADVANCE_AFTER_FEEDBACK" }
  | { type: "GO_BACK" }
  | { type: "START_SUBMIT" }
  | { type: "COMPLETE_PREVIEW"; result: QuizSubmissionResult }
  | { type: "RESET" };

function countAnswered(answers: QuizCategoricalAnswers): number {
  let count = 0;
  if (answers.professional_role) count++;
  if (answers.monthly_sales) count++;
  if (answers.inventory_size) count++;
  if (answers.primary_commercial_challenge) count++;
  return count;
}

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        step: action.payload.step,
        answers: action.payload.answers,
        origin: action.payload.origin,
        utms: action.payload.utms,
        isAdvancing: false,
      };
    case "SELECT_OPTION":
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.key]: action.value,
        },
        isAdvancing: true,
      };
    case "ADVANCE_AFTER_FEEDBACK": {
      const nextStep = Math.min(state.step + 1, 5) as QuizStepNumber;
      return {
        ...state,
        step: nextStep,
        isAdvancing: false,
      };
    }
    case "GO_BACK": {
      if (state.step <= 1) return state;
      return {
        ...state,
        step: (state.step - 1) as QuizStepNumber,
        isAdvancing: false,
      };
    }
    case "START_SUBMIT":
      return {
        ...state,
        status: "submitting",
      };
    case "COMPLETE_PREVIEW":
      return {
        ...state,
        status: "preview_completed",
        submissionResult: action.result,
      };
    case "RESET":
      return {
        ...state,
        step: 1,
        answers: {},
        status: "in_progress",
        isAdvancing: false,
        submissionResult: null,
      };
  }
}

interface QuizEngineProps {
  initialSearch?: string;
  submissionAdapter?: LeadSubmissionPort;
  autoAdvanceDelayMs?: number;
  isPreviewMode?: boolean;
}

export function QuizEngine({
  initialSearch = "",
  submissionAdapter = defaultQuizSubmissionAdapter,
  autoAdvanceDelayMs = 180,
  isPreviewMode = true,
}: QuizEngineProps) {
  const initialAttr = sanitizeAttributionFromSearch(initialSearch);

  const [state, dispatch] = useReducer(quizReducer, {
    step: 1,
    answers: {},
    status: "in_progress",
    isAdvancing: false,
    origin: initialAttr.origin,
    utms: initialAttr.utms,
    submissionResult: null,
  });

  const [contactValidated, setContactValidated] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const advanceTimerRef = useRef<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasHydratedRef = useRef(false);

  // Hidrata progresso categórico não pessoal do sessionStorage (client-only, SSR-safe)
  useEffect(() => {
    const search = initialSearch || window.location.search;
    const urlAttr = sanitizeAttributionFromSearch(search);
    const saved = loadQuizProgress();

    if (saved) {
      dispatch({
        type: "HYDRATE",
        payload: {
          step: saved.step,
          answers: saved.answers,
          origin: urlAttr.origin !== "direct" ? urlAttr.origin : saved.origin,
          utms: urlAttr.utms,
        },
      });
    } else {
      dispatch({
        type: "HYDRATE",
        payload: {
          step: 1,
          answers: {},
          origin: urlAttr.origin,
          utms: urlAttr.utms,
        },
      });
    }
    hasHydratedRef.current = true;
  }, [initialSearch]);

  // Persiste apenas respostas categóricas (Etapas 1–4) e etapa recuperável (sem UTMs nem PII)
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    if (state.status === "preview_completed") {
      clearQuizProgress();
      return;
    }
    saveQuizProgress({
      version: 1,
      step: state.step,
      answers: state.answers,
      origin: state.origin,
    });
  }, [state.step, state.answers, state.origin, state.status]);

  // Limpa timer de avanço ao desmontar
  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  // Move foco para o título da etapa atual ao avançar/voltar (acessibilidade)
  useEffect(() => {
    if (hasHydratedRef.current) {
      headingRef.current?.focus();
    }
  }, [state.step, state.status]);

  const handleSelectOption = (key: CategoricalQuestionKey, value: string) => {
    // Proteção contra cliques múltiplos e avanço duplicado
    if (state.isAdvancing || state.status !== "in_progress") return;

    dispatch({ type: "SELECT_OPTION", key, value });
    setConfirmReset(false);

    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }

    if (autoAdvanceDelayMs <= 0) {
      dispatch({ type: "ADVANCE_AFTER_FEEDBACK" });
    } else {
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        dispatch({ type: "ADVANCE_AFTER_FEEDBACK" });
      }, autoAdvanceDelayMs);
    }
  };

  const handleGoBack = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setConfirmReset(false);
    dispatch({ type: "GO_BACK" });
  };

  const handleRestart = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    clearQuizProgress();
    setContactValidated(false);
    setConfirmReset(false);
    dispatch({ type: "RESET" });
  };

  const handleSubmitContact = async (
    contact: QuizContactData,
    isSyntheticDemo: boolean
  ) => {
    if (
      !state.answers.professional_role ||
      !state.answers.monthly_sales ||
      !state.answers.inventory_size ||
      !state.answers.primary_commercial_challenge
    ) {
      return;
    }

    setContactValidated(true);
    dispatch({ type: "START_SUBMIT" });
    const result = await submissionAdapter.submit({
      answers: {
        professional_role: state.answers.professional_role,
        monthly_sales: state.answers.monthly_sales,
        inventory_size: state.answers.inventory_size,
        primary_commercial_challenge: state.answers.primary_commercial_challenge,
      },
      contact,
      origin: state.origin,
      utms: state.utms,
      isSyntheticDemo,
    });
    clearQuizProgress();
    dispatch({ type: "COMPLETE_PREVIEW", result });
  };

  const answeredCount = countAnswered(state.answers);
  const canRenderCompletion =
    state.status === "preview_completed" &&
    state.submissionResult?.status === "demo_only" &&
    answeredCount === 4 &&
    contactValidated;
  const currentCategoricalStep =
    state.step <= 4 ? CATEGORICAL_STEPS[state.step - 1] : undefined;
  const segmentation = buildQuizSegmentation(state.answers);

  return (
    <div className="min-h-[100dvh] bg-[#080808] text-white flex flex-col pb-[env(safe-area-inset-bottom)]">
      {/* Header Compacto NC Intelligence */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#080808]/94 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={isPreviewMode ? "/?preview=nc2" : "/"}
              aria-label="Voltar para a página do NC CRM"
              className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={ncLogo}
                alt="NC CRM by NC Agência"
                width={140}
                height={54}
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/85">
              <Sparkles className="h-3 w-3 text-primary" />
              <span>NC Intelligence</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {answeredCount > 0 && state.status !== "preview_completed" && (
              confirmReset ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="rounded-lg border border-primary/50 bg-primary/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-primary/25 cursor-pointer"
                  >
                    Confirmar reinício
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-white/12 px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reiniciar</span>
                </button>
              )
            )}

            <a
              href={isPreviewMode ? "/?preview=nc2" : "/"}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 font-sans text-xs font-medium text-[var(--text-secondary)] hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Sair</span>
            </a>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal — Composição Assimétrica Desktop + Natural Mobile */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Área Principal do Quiz (560px–760px) */}
          <div className="min-w-0 lg:col-span-7 xl:col-span-8">
            <div className="mx-auto max-w-[720px] rounded-2xl nc-vsl-shell overflow-hidden">
              <div className="h-px w-full nc-hairline-top" aria-hidden="true" />

              <div className="p-5 sm:p-7 lg:p-8 space-y-6">
                <QuizProgress
                  currentStep={state.step}
                  answeredCount={answeredCount}
                  status={state.status}
                />

                {/* Região viva para anunciar mudança de etapa a leitores de tela */}
                <div className="sr-only" aria-live="polite">
                  {state.status === "preview_completed"
                    ? "Simulação de qualificação concluída."
                    : `Etapa ${state.step} de 5.`}
                </div>

                {canRenderCompletion && state.submissionResult ? (
                  <QuizCompletionView
                    segmentation={segmentation}
                    submissionResult={state.submissionResult}
                    isHomologation={isPreviewMode}
                    onRestart={handleRestart}
                  />
                ) : currentCategoricalStep ? (
                  <div
                    key={currentCategoricalStep.key}
                    className="nc-tab-enter space-y-5"
                  >
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                        {currentCategoricalStep.eyebrow}
                      </span>
                      <h1
                        ref={headingRef}
                        tabIndex={-1}
                        className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight focus:outline-none"
                      >
                        {currentCategoricalStep.question}
                      </h1>
                      <p className="mt-2 font-sans text-sm text-[var(--text-secondary)]">
                        {currentCategoricalStep.description}
                      </p>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label={currentCategoricalStep.question}
                      className="space-y-2.5"
                    >
                      {currentCategoricalStep.options.map((opt, idx) => (
                        <QuizOption
                          key={opt.id}
                          id={opt.id}
                          label={opt.label}
                          index={idx}
                          selected={state.answers[currentCategoricalStep.key] === opt.id}
                          disabled={state.isAdvancing}
                          onSelect={() =>
                            handleSelectOption(currentCategoricalStep.key, opt.id)
                          }
                        />
                      ))}
                    </div>

                    {state.step > 1 && (
                      <div className="pt-2 border-t border-white/8 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={handleGoBack}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Voltar</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div key="contact-step" className="nc-tab-enter space-y-5">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                        Etapa Final · Identificação
                      </span>
                      <h1
                        ref={headingRef}
                        tabIndex={-1}
                        className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight focus:outline-none"
                      >
                        Seus benefícios estão quase liberados.
                      </h1>
                      <p className="mt-2 font-sans text-sm text-[var(--text-secondary)]">
                        Preencha suas informações para concluir a qualificação.
                      </p>
                    </div>

                    <QuizContactStep
                      isSubmitting={state.status === "submitting"}
                      isHomologation={isPreviewMode}
                      onSubmit={handleSubmitContact}
                    />

                    <div className="pt-2 border-t border-white/8">
                      <button
                        type="button"
                        onClick={handleGoBack}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Voltar para a etapa anterior</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Área Complementar Discreta (Desktop) */}
          <aside
            aria-label="Contexto dos benefícios"
            className="min-w-0 lg:col-span-5 xl:col-span-4 space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-[#101014] p-5 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>O que você libera ao concluir</span>
              </div>
              <DualBenefitSummary className="sm:grid-cols-1" />
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#0c0c10] p-4 flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p>
                Suas respostas ajudam a contextualizar o atendimento da sua loja. Apenas o progresso categórico das etapas 1 a 4 é salvo temporariamente nesta aba.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
