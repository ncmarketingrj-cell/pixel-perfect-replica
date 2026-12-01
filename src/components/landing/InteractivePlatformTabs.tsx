import React, { useRef, useState } from "react";
import {
  Workflow,
  BarChart3,
  Bot,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Layers,
  Clock,
  Car,
  ShieldCheck,
} from "lucide-react";

import kanbanRealImg from "@/assets/real-crm-kanban.jpg";
import dashboardRealImg from "@/assets/real-crm-dashboard.png";
import conversasRealImg from "@/assets/real-crm-conversas.png";
import { TrialCtaButton } from "./TrialModal";

export type PlatformTabId = "kanban" | "dashboard" | "ia";

const TAB_ORDER: PlatformTabId[] = ["kanban", "dashboard", "ia"];

export function InteractivePlatformTabs() {
  const [activeTab, setActiveTab] = useState<PlatformTabId>("kanban");
  const tabRefs = useRef<Record<PlatformTabId, HTMLButtonElement | null>>({
    kanban: null,
    dashboard: null,
    ia: null,
  });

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
        tabRefs.current[nextTab]?.focus();
      }
    }
  };

  return (
    <div className="w-full">
      {/* Seletor Interativo das 3 Abas */}
      <div
        role="tablist"
        aria-label="Telas do NC CRM"
        className="flex flex-col sm:flex-row items-center justify-center gap-3"
      >
        <button
          ref={(el) => {
            tabRefs.current.kanban = el;
          }}
          id="platform-tab-kanban"
          role="tab"
          type="button"
          aria-selected={activeTab === "kanban"}
          aria-controls="platform-panel-kanban"
          tabIndex={activeTab === "kanban" ? 0 : -1}
          onClick={() => setActiveTab("kanban")}
          onKeyDown={(e) => handleTabKeyDown(e, "kanban")}
          className={`flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${activeTab === "kanban"
              ? "border-primary bg-primary/15 text-white shadow-glow"
              : "border-white/10 bg-[#121214] text-white/70 hover:bg-white/5 hover:text-white"
            }`}
        >
          <Workflow className={`h-4 w-4 ${activeTab === "kanban" ? "text-primary" : "text-white/50"}`} />
          <span>Funil de vendas</span>
        </button>

        <button
          ref={(el) => {
            tabRefs.current.dashboard = el;
          }}
          id="platform-tab-dashboard"
          role="tab"
          type="button"
          aria-selected={activeTab === "dashboard"}
          aria-controls="platform-panel-dashboard"
          tabIndex={activeTab === "dashboard" ? 0 : -1}
          onClick={() => setActiveTab("dashboard")}
          onKeyDown={(e) => handleTabKeyDown(e, "dashboard")}
          className={`flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${activeTab === "dashboard"
              ? "border-primary bg-primary/15 text-white shadow-glow"
              : "border-white/10 bg-[#121214] text-white/70 hover:bg-white/5 hover:text-white"
            }`}
        >
          <BarChart3 className={`h-4 w-4 ${activeTab === "dashboard" ? "text-primary" : "text-white/50"}`} />
          <span>Gestão comercial</span>
        </button>

        <button
          ref={(el) => {
            tabRefs.current.ia = el;
          }}
          id="platform-tab-ia"
          role="tab"
          type="button"
          aria-selected={activeTab === "ia"}
          aria-controls="platform-panel-ia"
          tabIndex={activeTab === "ia" ? 0 : -1}
          onClick={() => setActiveTab("ia")}
          onKeyDown={(e) => handleTabKeyDown(e, "ia")}
          className={`flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${activeTab === "ia"
              ? "border-primary bg-primary/15 text-white shadow-glow"
              : "border-white/10 bg-[#121214] text-white/70 hover:bg-white/5 hover:text-white"
            }`}
        >
          <Bot className={`h-4 w-4 ${activeTab === "ia" ? "text-primary" : "text-white/50"}`} />
          <span>Inteligência artificial</span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        </button>
      </div>

      {/* Exibição do Conteúdo da Aba com Transição Suave */}
      <div className="mt-8">
        {activeTab === "kanban" && (
          <div
            id="platform-panel-kanban"
            role="tabpanel"
            aria-labelledby="platform-tab-kanban"
            tabIndex={0}
            className="animate-in fade-in duration-300 space-y-6 focus-visible:outline-none"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-sans text-base sm:text-lg text-white font-medium">
                Visualize cada negociação por etapa e não deixe nenhum comprador sem retorno.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Colunas: Novo Lead, Chatbot/IA, Atendimento Humano
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Distribuição ágil para vendedores
                </span>
              </div>
            </div>

            {/* Print Real com Moldura Premium */}
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0e] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/8 bg-[#141416] px-4 py-2.5 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[10px] text-white/50 ml-2">
                    NC Agência › Funil
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-primary font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Interface do NC CRM · Dados ilustrativos</span>
                </div>
              </div>

              <div className="p-2 sm:p-3 bg-[#0a0a0c]">
                <img
                  src={kanbanRealImg}
                  alt="Interface do Funil Kanban do NC CRM (dados ilustrativos)"
                  className="w-full rounded-xl object-cover border border-white/5 shadow-inner"
                  loading="lazy"
                  width={1920}
                  height={846}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div
            id="platform-panel-dashboard"
            role="tabpanel"
            aria-labelledby="platform-tab-dashboard"
            tabIndex={0}
            className="animate-in fade-in duration-300 space-y-6 focus-visible:outline-none"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-sans text-base sm:text-lg text-white font-medium">
                Acompanhe leads ativos, retornos pendentes e o ritmo comercial da sua loja em um só painel.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Indicadores de oportunidades ativas e novos leads
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Controle de pendências e retornos diários
                </span>
              </div>
            </div>

            {/* Print Real com Moldura Premium */}
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0e] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/8 bg-[#141416] px-4 py-2.5 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[10px] text-white/50 ml-2">
                    NC Agência › Início
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-primary font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Interface do NC CRM · Dados ilustrativos</span>
                </div>
              </div>

              <div className="p-2 sm:p-3 bg-[#0a0a0c]">
                <img
                  src={dashboardRealImg}
                  alt="Interface do Dashboard Gerencial do NC CRM (dados ilustrativos)"
                  className="w-full rounded-xl object-cover border border-white/5 shadow-inner"
                  loading="lazy"
                  width={1920}
                  height={840}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "ia" && (
          <div
            id="platform-panel-ia"
            role="tabpanel"
            aria-labelledby="platform-tab-ia"
            tabIndex={0}
            className="animate-in fade-in duration-300 space-y-6 focus-visible:outline-none"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-sans text-base sm:text-lg text-white font-medium">
                Responda compradores na hora com uma IA preparada para dúvidas comuns de quem busca um carro.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Atendimento 24/7 conectado ao WhatsApp
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Transição imediata para o consultor humano
                </span>
              </div>
            </div>

            {/* Print Real com Moldura Premium */}
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0e] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/8 bg-[#141416] px-4 py-2.5 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[10px] text-white/50 ml-2">
                    NC Agência › Conversas › WhatsApp
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-primary font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Interface do NC CRM · Dados ilustrativos</span>
                </div>
              </div>

              <div className="p-2 sm:p-3 bg-[#0a0a0c]">
                <img
                  src={conversasRealImg}
                  alt="Interface de Conversas e Atendimento IA do NC CRM (dados ilustrativos)"
                  className="w-full rounded-xl object-cover border border-white/5 shadow-inner"
                  loading="lazy"
                  width={1920}
                  height={842}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA de Fechamento da Seção Interativa */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
        <TrialCtaButton
          position="features"
          label="TESTAR GRÁTIS POR 7 DIAS"
          className="h-12 px-7 text-xs sm:text-sm font-semibold"
        />
        <span className="text-xs text-muted-foreground">
          Liberação rápida dos seus 7 dias grátis pelo WhatsApp.
        </span>
      </div>
    </div>
  );
}

