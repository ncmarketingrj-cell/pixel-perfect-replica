import React, { useRef, useState } from "react";
import {
  Workflow,
  BarChart3,
  Bot,
  CheckCircle2,
  Maximize2,
  AlertTriangle,
  Layers,
  TrendingUp,
} from "lucide-react";

import kanbanRealImg from "@/assets/real-crm-kanban.jpg";
import dashboardRealImg from "@/assets/real-crm-dashboard.png";
import conversasRealImg from "@/assets/real-crm-conversas.png";
import { QUIZ_CTA_MICROCOPY } from "@/config/leadMagnet";
import { TrialCtaButton, useTrial } from "./TrialModal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type PlatformTabId = "kanban" | "dashboard" | "ia";

interface PlatformTabItem {
  id: PlatformTabId;
  label: string;
  breadcrumb: string;
  headline: string;
  problem: string;
  feature: string;
  benefit: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /**
   * Ampliação acessível habilitada apenas para capturas previamente sanitizadas.
   */
  allowZoom: boolean;
  icon: typeof Workflow;
  showPulse?: boolean;
}

const PLATFORM_TABS: PlatformTabItem[] = [
  {
    id: "kanban",
    label: "Funil de vendas",
    breadcrumb: "NC Agência › Funil",
    headline: "Cada oportunidade no lugar certo.",
    problem:
      "Contatos espalhados em conversas soltas dificultam saber quem aguarda retorno e qual vendedor está responsável.",
    feature:
      "Funil visual em Kanban organizado por etapa: Novo Lead, Chatbot/IA, Atendimento Humano e Follow-up.",
    benefit:
      "Visibilidade clara de cada negociação em andamento e distribuição ágil para a equipe comercial.",
    highlights: [
      "Colunas dedicadas por estágio da venda",
      "Identificação rápida de leads que precisam de resposta",
      "Visão centralizada das oportunidades da loja",
    ],
    image: kanbanRealImg,
    imageAlt: "Interface do Funil Kanban do NC CRM (dados ilustrativos)",
    imageWidth: 1920,
    imageHeight: 846,
    allowZoom: true,
    icon: Workflow,
  },
  {
    id: "dashboard",
    label: "Gestão comercial",
    breadcrumb: "NC Agência › Início",
    headline: "Tenha mais controle sobre sua operação.",
    problem:
      "Sem uma visão consolidada do pátio comercial, pendências e novos contatos passam despercebidos ao longo da semana.",
    feature:
      "Painel inicial com indicadores de oportunidades ativas, novos leads na semana, agenda e lista de oportunidades recentes.",
    benefit:
      "Acompanhamento objetivo do ritmo comercial da loja e identificação rápida de pontos de atenção.",
    highlights: [
      "Resumo de oportunidades ativas e novos leads",
      "Controle de retornos e reuniões agendadas",
      "Visibilidade operacional para gestores e sócios",
    ],
    image: dashboardRealImg,
    imageAlt: "Interface do Dashboard Gerencial do NC CRM (dados ilustrativos)",
    imageWidth: 1920,
    imageHeight: 840,
    allowZoom: false,
    icon: BarChart3,
  },
  {
    id: "ia",
    label: "Inteligência artificial",
    breadcrumb: "NC Agência › Conversas › WhatsApp",
    headline: "A IA prepara. Seu vendedor negocia.",
    problem:
      "A demora no primeiro contato pelo WhatsApp esfria compradores interessados antes mesmo do vendedor responder.",
    feature:
      "Atendimento inicial conectado ao WhatsApp com coleta de informações relevantes e passagem de bastão para o consultor.",
    benefit:
      "Sua equipe assume a conversa com o contexto já organizado na tela, focando diretamente na negociação.",
    highlights: [
      "Primeiro atendimento imediato no WhatsApp",
      "Triagem comercial integrada ao histórico do contato",
      "Transição com um clique para o atendimento humano",
    ],
    image: conversasRealImg,
    imageAlt: "Interface de Conversas e Atendimento IA do NC CRM (dados ilustrativos)",
    imageWidth: 1920,
    imageHeight: 842,
    allowZoom: false,
    icon: Bot,
    showPulse: true,
  },
];

const TAB_ORDER: PlatformTabId[] = ["kanban", "dashboard", "ia"];

export function InteractivePlatformTabs() {
  const { experience } = useTrial();
  const [activeTab, setActiveTab] = useState<PlatformTabId>("kanban");
  const [zoomOpen, setZoomOpen] = useState(false);
  const tabRefs = useRef<Record<PlatformTabId, HTMLButtonElement | null>>({
    kanban: null,
    dashboard: null,
    ia: null,
  });

  const currentTab =
    PLATFORM_TABS.find((tab) => tab.id === activeTab) ?? PLATFORM_TABS[0]!;

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentId: PlatformTabId
  ) => {
    const currentIdx = TAB_ORDER.indexOf(currentId);
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % TAB_ORDER.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = TAB_ORDER.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = TAB_ORDER[nextIdx];
      if (nextTab) {
        setActiveTab(nextTab);
        setZoomOpen(false);
        tabRefs.current[nextTab]?.focus();
      }
    }
  };

  return (
    <div className="w-full">
      {/* Seletor Interativo das 3 Abas (WAI-ARIA Tabs preservado) */}
      <div
        role="tablist"
        aria-label="Telas do NC CRM"
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3"
      >
        {PLATFORM_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`platform-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`platform-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => {
                setActiveTab(tab.id);
                setZoomOpen(false);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
              className={`flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0d] ${
                isActive
                  ? "border-[var(--border-accent)] bg-primary/14 text-white shadow-glow"
                  : "border-white/10 bg-[#121215] text-[var(--text-secondary)] hover:border-white/20 hover:bg-white/6 hover:text-white"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-primary" : "text-white/55"
                }`}
              />
              <span>{tab.label}</span>
              {tab.showPulse && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shrink-0"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Painel Ativo — Composição Assimétrica Desktop (70% Interface Real / 30% Contexto Comercial) */}
      <div className="mt-8 sm:mt-10">
        <div
          key={currentTab.id}
          id={`platform-panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`platform-tab-${currentTab.id}`}
          tabIndex={0}
          className="nc-tab-enter grid items-start gap-6 xl:grid-cols-12 xl:gap-7 focus-visible:outline-none"
        >
          {/* Interface Real em Protagonismo (~70% no Desktop amplo, 100% abaixo de xl) */}
          <div className="min-w-0 xl:col-span-8">
            <div className="relative overflow-hidden rounded-2xl nc-vsl-shell">
              <div className="h-px w-full nc-hairline-top" aria-hidden="true" />

              {/* Barra Técnica Discreta */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#121215] px-3.5 sm:px-5 py-2.5 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="hidden sm:flex gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[11px] text-white/70 truncate">
                    {currentTab.breadcrumb}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-white/90 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Interface do NC CRM · Dados ilustrativos</span>
                  </div>

                  {currentTab.allowZoom && (
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-label={`Ampliar interface: ${currentTab.label}`}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-mono font-medium text-white hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>Ampliar</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Imagem Real com Proporção Reservada (anti-CLS) */}
              <div className="bg-[#09090b] p-2 sm:p-3">
                <img
                  src={currentTab.image}
                  alt={currentTab.imageAlt}
                  className="w-full h-auto rounded-xl object-contain border border-white/6"
                  loading="lazy"
                  width={currentTab.imageWidth}
                  height={currentTab.imageHeight}
                />
              </div>
            </div>
          </div>

          {/* Painel de Contextualização Comercial Externo (Problema → Funcionalidade → Benefício) */}
          <div className="min-w-0 xl:col-span-4 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
                {currentTab.label}
              </span>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
                {currentTab.headline}
              </h3>
            </div>

            <div className="space-y-3.5 border-t border-white/8 pt-4 text-xs sm:text-[13px] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-white/55 shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Gargalo comum
                  </div>
                  <p className="mt-0.5 text-[var(--text-secondary)]">
                    {currentTab.problem}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Na plataforma
                  </div>
                  <p className="mt-0.5 text-[var(--text-secondary)]">
                    {currentTab.feature}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <TrendingUp className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Ganho operacional
                  </div>
                  <p className="mt-0.5 text-white/95 font-medium">
                    {currentTab.benefit}
                  </p>
                </div>
              </div>
            </div>

            {/* Anotações Contextuais Externas à Interface */}
            <ul className="space-y-2 border-t border-white/8 pt-4 text-xs text-[var(--text-secondary)]">
              {currentTab.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modal de Ampliação Acessível (habilitado apenas para capturas sanitizadas) */}
      {currentTab.allowZoom && (
        <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
          <DialogContent className="max-w-[96vw] xl:max-w-[90vw] max-h-[92vh] border border-white/14 bg-[#0d0d10] p-4 sm:p-6 text-white">
            <DialogHeader className="text-left">
              <DialogTitle className="font-display text-base sm:text-lg font-semibold text-white">
                {currentTab.label} — {currentTab.headline}
              </DialogTitle>
              <DialogDescription className="text-xs text-[var(--text-muted)]">
                Visualização ampliada da interface real do NC CRM (dados ilustrativos). Pressione Esc ou clique no botão fechar para voltar.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 overflow-auto rounded-xl border border-white/10 bg-[#080808] p-2">
              <img
                src={currentTab.image}
                alt={currentTab.imageAlt}
                width={currentTab.imageWidth}
                height={currentTab.imageHeight}
                className="min-w-[920px] sm:min-w-0 w-full h-auto rounded-lg"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* CTA de Fechamento da Seção Interativa */}
      <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 text-center">
        <TrialCtaButton
          position="features"
          label="QUERO MEUS 7 DIAS GRÁTIS"
          className="h-12 sm:h-13 px-7 text-xs sm:text-sm font-semibold"
        />
        <span className="text-xs text-[var(--text-muted)]">
          {experience.showFutureQuizMicrocopy
            ? QUIZ_CTA_MICROCOPY
            : "Liberação rápida dos seus 7 dias grátis pelo WhatsApp."}
        </span>
      </div>
    </div>
  );
}
