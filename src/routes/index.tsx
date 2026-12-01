import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Fragment, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Database,
  ArrowRight,
  BarChart3,
  Bot,
  Sparkles,
  Target,
  Users,
  Zap,
  ChevronRight,
  ShieldCheck,
  Building2,
  Workflow,
  Check,
  Car,
  MessageSquare,
  Menu,
  X,
  Layers,
  ArrowUpRight,
  Phone,
  HelpCircle,
  Eye,
  Pause,
  Play,
} from "lucide-react";

import ncLogo from "@/assets/nc-logo-optimized.webp";
import heroVictoriaShowroom from "@/assets/hero-victoria-showroom.jpg";
import heroVictoriaMobile from "@/assets/hero-victoria-mobile.jpg";

import { CRM_CONFIG, getOfficialWhatsAppTrialUrl } from "@/config/platform";
import {
  TrialProvider,
  TrialCtaButton,
  useTrial,
} from "@/components/landing/TrialModal";
import { InteractivePlatformTabs } from "@/components/landing/InteractivePlatformTabs";
import { HeroVideoPlayer } from "@/components/landing/HeroVideoPlayer";
import { AiDemoVideoPlayer } from "@/components/landing/AiDemoVideoPlayer";
import { VslVideoPlayer } from "@/components/landing/VslVideoPlayer";
import {
  DualBenefitSummary,
  LeadMagnetSection,
} from "@/components/landing/LeadMagnetSection";
import { LegalModals, type LegalModalType } from "@/components/landing/LegalModals";
import {
  FUTURE_QUIZ_FAQ_ITEMS,
  QUIZ_CTA_MICROCOPY,
  resolveCommercialExperience,
  type CommercialExperienceState,
} from "@/config/leadMagnet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useInView } from "@/hooks/use-in-view";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "NC CRM — CRM Automotivo com Inteligência Artificial | by NC Agência",
      },
      {
        name: "description",
        content:
          "Pare de perder oportunidades por demora no atendimento. Conheça o NC CRM: software automotivo com inteligência artificial que ajuda sua loja a responder mais rápido, qualificar compradores e organizar cada negociação.",
      },
      {
        name: "keywords",
        content:
          "CRM automotivo, inteligência artificial para lojas de carros, software para revenda de veículos, CRM para concessionárias, gestão de leads automotivos, Kanban automotivo, primeiro atendimento rápido, NC CRM, NC Agência",
      },
      {
        property: "og:title",
        content: "NC CRM — CRM Automotivo com Inteligência Artificial",
      },
      {
        property: "og:description",
        content:
          "Pare de perder oportunidades por demora no atendimento. Conheça o NC CRM: inteligência artificial feita especialmente para lojas de veículos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "NC CRM by NC Agência" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: Index,
});

function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <img
      src={ncLogo}
      alt="NC CRM by NC Agência"
      className={`${className} object-contain transition-transform duration-200 hover:scale-105`}
      width={140}
      height={54}
      loading="eager"
    />
  );
}

function Container({
  children,
  className = "",
  size = "wide",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "narrow" | "default" | "wide" | "hero";
}) {
  const sizeClasses = {
    narrow: "max-w-4xl",
    default: "max-w-6xl",
    wide: "max-w-[1536px]",
    hero: "max-w-[1600px]",
  };

  return (
    <div
      className={`mx-auto w-full ${sizeClasses[size]} px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-[11px] font-mono tracking-wide text-white/85">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      <span>{children}</span>
    </div>
  );
}

const tickerItems = [
  "CRM Automotivo com Inteligência Artificial",
  "Primeiro Atendimento Imediato no WhatsApp",
  "Funil Kanban de Oportunidades",
  "Histórico de Conversas e Veículos",
  "Qualificação de Troca e Entrada com IA",
  "Controle de Follow-up da Equipe",
  "Visão Clara das Negociações",
  "Teste Grátis por 7 Dias",
];

const faqItems = [
  {
    question: "O NC CRM é exclusivo para o setor automotivo?",
    answer:
      "Sim. O software foi desenvolvido especificamente para lojas de veículos, revendas de seminovos, multimarcas e concessionárias. Os fluxos de triagem, etapas do funil e respostas da IA já contemplam carro na troca, valor de entrada e rotina de pátio.",
  },
  {
    question: "Como funciona a IA de atendimento?",
    answer:
      "A IA atua no primeiro atendimento conectado ao WhatsApp. Assim que o comprador demonstra interesse em um veículo, ela responde na hora, tira dúvidas iniciais e coleta dados essenciais — como forma de pagamento, entrada e carro na troca — entregando tudo organizado para o vendedor.",
  },
  {
    question: "A IA substitui o vendedor?",
    answer:
      "Não. A IA elimina a demora no primeiro contato e faz a triagem inicial. A negociação de valores, avaliação do usado, agendamento de visita e fechamento da venda continuam sob comando da sua equipe comercial.",
  },
  {
    question: "Posso organizar minhas oportunidades em Kanban?",
    answer:
      "Sim. O NC CRM oferece um painel visual em Kanban para acompanhar cada negociação por etapa: novo lead, atendimento por IA, atendimento humano, visita e follow-up.",
  },
  {
    question: "O que posso testar durante os 7 dias?",
    answer:
      "Durante os 7 dias grátis você acessa a plataforma na prática na rotina da sua loja: organização do funil comercial, gestão de contatos, histórico de conversas e atendimento inicial com inteligência artificial.",
  },
  {
    question: "Como começo a usar a plataforma?",
    answer:
      "Basta clicar em qualquer botão de teste gratuito nesta página para abrir o WhatsApp oficial da nossa equipe com a solicitação preenchida. Liberamos seu acesso e auxiliamos na configuração inicial da loja.",
  },
];

function Index() {
  const { ref: vslRef, isInView: vslInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const { ref: plataformaRef, isInView: plataformaInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const { ref: iaRef, isInView: iaInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const { ref: ofertaRef, isInView: ofertaInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const { ref: faqRef, isInView: faqInView } = useInView<HTMLElement>({ threshold: 0.1 });

  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [activeAiStep, setActiveAiStep] = useState<string>("01");
  const [commercialExperience, setCommercialExperience] =
    useState<CommercialExperienceState>(() => resolveCommercialExperience("", false));

  useEffect(() => {
    setCommercialExperience(
      resolveCommercialExperience(window.location.search, import.meta.env.DEV)
    );
  }, []);

  const baseFaqItems = commercialExperience.showFutureFaqItems
    ? faqItems.map((item, idx) =>
        idx === 5
          ? {
              ...item,
              answer:
                "Basta clicar em qualquer botão desta página para concluir a qualificação rápida em 5 etapas. Ao finalizar, você acessa a página de conclusão com o material gratuito e o direcionamento para falar com nossa consultora Renata.",
            }
          : item
      )
    : faqItems;

  const visibleFaqItems = commercialExperience.showFutureFaqItems
    ? [...baseFaqItems, ...FUTURE_QUIZ_FAQ_ITEMS.slice(1)]
    : baseFaqItems;

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <TrialProvider
      experience={commercialExperience}
      onNavigateInternal={(href) => {
        void router.navigate({ href });
      }}
    >
      {/* 1. HEADER PREMIUM — NC INTELLIGENCE */}
      <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-[#080808]/92 backdrop-blur-xl">
        <Container className="flex h-16 sm:h-20 items-center justify-between gap-3">
          {/* Logo do Produto */}
          <a
            href="#"
            aria-label={`${CRM_CONFIG.productName} ${CRM_CONFIG.signature}`}
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Logo className="h-8 sm:h-9 w-auto" />
          </a>

          {/* Links de Navegação Desktop por Âncora */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 xl:gap-9 text-[13px] tracking-[-0.01em] font-medium text-[var(--text-secondary)]"
          >
            <a
              href="#vsl"
              className="hover:text-white transition-colors duration-150 py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:text-white focus-visible:underline underline-offset-4"
            >
              Apresentação
            </a>
            <a
              href="#plataforma"
              className="hover:text-white transition-colors duration-150 py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:text-white focus-visible:underline underline-offset-4"
            >
              Plataforma
            </a>
            <a
              href="#inteligencia-artificial"
              className="hover:text-white transition-colors duration-150 py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:text-white focus-visible:underline underline-offset-4"
            >
              Inteligência Artificial
            </a>
            <a
              href="#duvidas"
              className="hover:text-white transition-colors duration-150 py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:text-white focus-visible:underline underline-offset-4"
            >
              Dúvidas
            </a>
          </nav>

          {/* CTA Desktop & Toggle Mobile */}
          <div className="flex items-center gap-2.5 shrink-0">
            <TrialCtaButton
              position="header"
              label="QUERO 7 DIAS GRÁTIS"
              className="hidden sm:inline-flex h-10 px-4 xl:px-5 text-[11px] xl:text-xs font-semibold tracking-[0.04em]"
            />

            {/* Botão Menu Mobile (área tátil 44x44px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#121215] text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        {/* Menu Mobile Retrátil */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-b border-white/10 bg-[#0d0d10] px-5 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col space-y-1 text-sm font-medium text-white/85">
              <a
                href="#vsl"
                onClick={closeMobileMenu}
                className="py-2.5 hover:text-white border-b border-white/6"
              >
                Apresentação
              </a>
              <a
                href="#plataforma"
                onClick={closeMobileMenu}
                className="py-2.5 hover:text-white border-b border-white/6"
              >
                Plataforma
              </a>
              <a
                href="#inteligencia-artificial"
                onClick={closeMobileMenu}
                className="py-2.5 hover:text-white border-b border-white/6"
              >
                Inteligência Artificial
              </a>
              <a
                href="#duvidas"
                onClick={closeMobileMenu}
                className="py-2.5 hover:text-white border-b border-white/6"
              >
                Dúvidas
              </a>
            </nav>

            <div className="pt-2">
              <TrialCtaButton
                position="header_mobile"
                label="QUERO MEUS 7 DIAS GRÁTIS"
                onAfterClick={closeMobileMenu}
                className="w-full h-12 text-xs font-semibold"
              />
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================== */}
        {/* 2. CINEMATIC HERO — PREMIUM AUTOMOTIVE SAAS (NC INTELLIGENCE)  */}
        {/* ============================================================== */}
        <section className="relative overflow-hidden border-b border-white/8 bg-[#080808] pt-0 pb-12 sm:pb-16 lg:pt-20 lg:pb-24">
          {/* Palco Fotográfico Unificado (<picture> evita download duplicado mobile/desktop) */}
          <div className="relative h-[225px] sm:h-[290px] w-full overflow-hidden lg:pointer-events-none lg:absolute lg:inset-0 lg:h-full">
            <picture className="block h-full w-full">
              <source media="(min-width: 1024px)" srcSet={heroVictoriaShowroom} />
              <img
                src={heroVictoriaMobile}
                alt="Victoria Maia em showroom automotivo — Fundadora da NC Agência e criadora do NC CRM"
                width={1024}
                height={682}
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_14%] lg:object-[76%_20%] lg:opacity-92"
              />
            </picture>

            {/* Integração fotográfica mobile */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent lg:hidden"
            />
            <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-2 rounded-lg border border-white/14 bg-[#0a0a0d]/90 px-3 py-1.5 backdrop-blur-md lg:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span className="font-display text-xs font-semibold text-white">
                {CRM_CONFIG.founderName}
              </span>
              <span className="text-[11px] font-mono text-primary">
                • NC Agência
              </span>
            </div>

            {/* Iluminação direcional e proteção tipográfica desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/82 to-transparent"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_at_25%_45%,rgba(8,8,8,0.55)_0%,transparent_72%)]"
            />
          </div>

          <Container className="relative z-10 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Plano Tipográfico Editorial (Esquerda - 7 colunas) */}
            <div className="pt-4 sm:pt-6 lg:pt-4 lg:col-span-7">
              {/* Eyebrow de Posicionamento */}
              <div className="hero-seq-badge inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[#141417]/90 px-3.5 py-1.5 text-[11px] sm:text-xs font-mono tracking-[0.06em] text-white/95 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>CRM AUTOMOTIVO COM INTELIGÊNCIA ARTIFICIAL</span>
                {commercialExperience.isPreviewMode && (
                  <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] text-primary">
                    HOMOLOGAÇÃO
                  </span>
                )}
              </div>

              {/* Headline Principal Preservada */}
              <div className="mt-4 sm:mt-6">
                <h1 className="hero-seq-h1-1 font-display font-semibold text-[clamp(2rem,4.3vw,3.75rem)] leading-[1.07] tracking-[-0.03em] text-white">
                  Sua IA atende.{" "}
                  <span className="text-primary block sm:inline mt-0.5 sm:mt-0">
                    Seu vendedor negocia. Sua loja vende.
                  </span>
                </h1>
              </div>

              {/* Subheadline de Clareza Comercial */}
              <p className="hero-seq-sub mt-4 sm:mt-5 max-w-xl font-sans text-[15px] sm:text-lg leading-[1.6] text-[var(--text-secondary)]">
                O CRM automotivo com inteligência artificial que atende seus clientes, qualifica oportunidades e prepara negociações para seus vendedores.
              </p>

              {/* CTAs do Hero */}
              <div className="hero-seq-cta mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <TrialCtaButton
                  position="hero"
                  label="QUERO MEUS 7 DIAS GRÁTIS"
                  className="h-12 sm:h-14 px-5 sm:px-7 text-xs sm:text-sm font-semibold"
                />

                <a
                  href="#plataforma"
                  className="inline-flex h-12 sm:h-14 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[#121215]/90 backdrop-blur-md px-5 sm:px-6 font-sans text-xs sm:text-sm font-semibold text-white btn-interaction hover:bg-white/10 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] whitespace-nowrap"
                >
                  <span>CONHECER A PLATAFORMA</span>
                  <ChevronRight className="h-4 w-4 text-primary shrink-0" />
                </a>
              </div>

              {/* Microcopy Comercial Ativa (preservando fluxo atual) */}
              <p className="mt-3.5 font-sans text-xs sm:text-[13px] text-[var(--text-muted)] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>
                  {commercialExperience.showFutureQuizMicrocopy
                    ? "Responda algumas perguntas e receba gratuitamente nosso material de inteligência comercial."
                    : "Liberação rápida do seu teste gratuito de 7 dias pelo WhatsApp."}
                </span>
              </p>

              {/* Indicadores de Autoridade Integrados */}
              <div className="hero-seq-metrics mt-7 sm:mt-9 grid grid-cols-3 gap-3 sm:gap-5 max-w-lg border-t border-white/10 pt-5 sm:pt-6">
                <div className="pr-2 border-r border-white/8">
                  <div className="font-display font-semibold text-xl sm:text-2xl text-white tracking-tight">
                    {CRM_CONFIG.storesServed}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[var(--text-muted)] mt-0.5">
                    Lojas Atendidas
                  </div>
                </div>

                <div className="pr-2 border-r border-white/8">
                  <div className="font-display font-semibold text-xl sm:text-2xl text-white tracking-tight">
                    {CRM_CONFIG.experienceYears}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[var(--text-muted)] mt-0.5">
                    No Setor Auto
                  </div>
                </div>

                <div>
                  <div className="font-display font-semibold text-xl sm:text-2xl text-primary tracking-tight">
                    7 Dias
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[var(--text-muted)] mt-0.5">
                    Teste Gratuito
                  </div>
                </div>
              </div>
            </div>

            {/* Palco Fotográfico Aberto à Direita (5 colunas): preserva o rosto de Victoria Maia */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end min-h-[440px]">
              <div className="hero-seq-photo inline-flex items-center gap-3 rounded-xl border border-white/14 bg-[#0b0b0e]/88 px-4 py-3 backdrop-blur-md shadow-2xl">
                <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                <div className="text-left">
                  <div className="font-display font-semibold text-sm text-white leading-tight">
                    {CRM_CONFIG.founderName}
                  </div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)] tracking-wide uppercase mt-0.5">
                    {CRM_CONFIG.founderRole}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================== */}
        {/* FAIXA DINÂMICA DE BENEFÍCIOS (CONTROLE ACESSÍVEL + HOVER/FOCO) */}
        {/* ============================================================== */}
        <div
          role="region"
          aria-label="Benefícios e capacidades do NC CRM"
          className={`nc-ticker-region relative overflow-hidden border-b border-white/8 bg-[#0c0c0f] py-3.5 select-none ${
            tickerPaused ? "nc-ticker-paused" : ""
          }`}
        >
          <div className="nc-ticker-mask pr-14">
            <div className="animate-marquee flex items-center">
              <div className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
                {tickerItems.map((item, i) => (
                  <Fragment key={`item-1-${i}`}>
                    <span className="whitespace-nowrap font-display font-medium text-xs sm:text-[13px] tracking-[0.01em] text-white/85">
                      {item}
                    </span>
                    <div className="flex items-center gap-2 opacity-75" aria-hidden="true">
                      <span className="h-1 w-1 rounded-full bg-primary/70" />
                      <img
                        src={ncLogo}
                        alt=""
                        width={24}
                        height={24}
                        className="h-3.5 w-auto object-contain brightness-125"
                      />
                    </div>
                  </Fragment>
                ))}
              </div>

              <div className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10" aria-hidden="true">
                {tickerItems.map((item, i) => (
                  <Fragment key={`item-2-${i}`}>
                    <span className="whitespace-nowrap font-display font-medium text-xs sm:text-[13px] tracking-[0.01em] text-white/85">
                      {item}
                    </span>
                    <div className="flex items-center gap-2 opacity-75">
                      <span className="h-1 w-1 rounded-full bg-primary/70" />
                      <img
                        src={ncLogo}
                        alt=""
                        width={24}
                        height={24}
                        className="h-3.5 w-auto object-contain brightness-125"
                      />
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTickerPaused((prev) => !prev)}
            aria-pressed={tickerPaused}
            aria-label={tickerPaused ? "Retomar faixa de benefícios" : "Pausar faixa de benefícios"}
            title={tickerPaused ? "Retomar faixa" : "Pausar faixa"}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/12 bg-[#121216]/95 text-white/80 hover:text-white hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer backdrop-blur-sm"
          >
            {tickerPaused ? <Play className="h-3.5 w-3.5 translate-x-0.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* ============================================================== */}
        {/* SEÇÃO VSL — PROTAGONISMO COMERCIAL & CTA PÓS-VSL               */}
        {/* ============================================================== */}
        <section
          ref={vslRef}
          id="vsl"
          className="relative border-b border-white/8 bg-[#0a0a0d] py-16 sm:py-24"
        >
          <Container>
            {/* Contextualização Comercial Pré-VSL */}
            <div className="mx-auto max-w-3xl text-center">
              <div className={`reveal-init stagger-delay-1 ${vslInView ? "reveal-visible" : ""}`}>
                <SectionBadge>Apresentação Oficial · ~2 min 30 s</SectionBadge>
              </div>
              <p
                className={`mt-3 font-sans text-sm sm:text-base text-[var(--text-secondary)] reveal-init stagger-delay-2 ${vslInView ? "reveal-visible" : ""
                  }`}
              >
                Assista à apresentação da inteligência artificial do NC CRM aplicada à rotina comercial de lojas de veículos.
              </p>
            </div>

            {/* Player Protagonista da VSL (YouTube ID ybfEnAArulE preservado) */}
            <div
              className={`mx-auto mt-7 sm:mt-9 max-w-5xl reveal-init stagger-delay-2 ${vslInView ? "reveal-visible" : ""
                }`}
            >
              <VslVideoPlayer
                videoId="ybfEnAArulE"
                title="NC CRM — Apresentação Oficial"
              />
            </div>

            {/* Bloco Pós-VSL: Transição Natural para a Oferta de 7 Dias Grátis */}
            <div className="mx-auto mt-12 sm:mt-14 max-w-3xl text-center">
              <h2
                className={`font-display font-semibold text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.025em] text-white reveal-init stagger-delay-2 ${vslInView ? "reveal-visible" : ""
                  }`}
              >
                Veja como o NC CRM transforma{" "}
                <span className="text-primary">o atendimento da sua loja.</span>
              </h2>

              <p
                className={`mt-4 font-sans text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] reveal-init stagger-delay-3 ${vslInView ? "reveal-visible" : ""
                  }`}
              >
                Entenda na prática como acelerar suas respostas, qualificar compradores e organizar cada negociação.
              </p>

              <div
                className={`mt-7 flex flex-col items-center justify-center gap-3 reveal-init stagger-delay-4 ${vslInView ? "reveal-visible" : ""
                  }`}
              >
                <TrialCtaButton
                  position="vsl"
                  label="QUERO MEUS 7 DIAS GRÁTIS"
                  className="h-12 sm:h-14 px-7 text-xs sm:text-sm font-semibold"
                />
                <span className="text-xs text-[var(--text-muted)]">
                  {commercialExperience.showFutureQuizMicrocopy
                    ? QUIZ_CTA_MICROCOPY
                    : "Ativação assistida dos seus 7 dias gratuitos pelo WhatsApp."}
                </span>
              </div>
            </div>

            {/* Vídeo Real do CRM — Sub-bloco Editorial "Por Dentro da Plataforma" */}
            <div className="mx-auto mt-16 sm:mt-20 max-w-5xl border-t border-white/8 pt-14 sm:pt-16">
              <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-10">
                <SectionBadge>Por Dentro da Plataforma</SectionBadge>
                <h2 className="mt-4 font-display font-semibold text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.14] tracking-[-0.025em] text-white">
                  Veja o NC CRM funcionando{" "}
                  <span className="text-primary">na prática.</span>
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Conheça como o atendimento, a organização das oportunidades e a gestão comercial se conectam em uma única plataforma.
                </p>
              </div>
              <HeroVideoPlayer />
            </div>
          </Container>
        </section>

        {/* ============================================================== */}
        {/* SEÇÃO 3 — SHOWCASE INTERATIVO: AS 3 INTERFACES REAIS DO CRM    */}
        {/* ============================================================== */}
        <section
          ref={plataformaRef}
          className="border-t border-white/8 bg-[#0b0b0d] py-20 sm:py-28"
          id="plataforma"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <div className={`reveal-init stagger-delay-1 ${plataformaInView ? "reveal-visible" : ""}`}>
                <SectionBadge>Plataforma na Prática</SectionBadge>
              </div>

              <h2
                className={`mt-4 font-display font-semibold text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.025em] text-white reveal-init stagger-delay-2 ${plataformaInView ? "reveal-visible" : ""
                  }`}
              >
                Menos oportunidades perdidas.{" "}
                <span className="text-primary">Mais controle sobre suas vendas.</span>
              </h2>

              <p
                className={`mt-4 font-sans text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] reveal-init stagger-delay-3 ${plataformaInView ? "reveal-visible" : ""
                  }`}
              >
                Navegue pelas telas reais do NC CRM e veja como sua loja centraliza leads, acompanha cada negociação e acelera o primeiro atendimento (telas demonstrativas com dados ilustrativos).
              </p>
            </div>

            {/* Seletor das 3 Abas com Telas Reais */}
            <div
              className={`mt-10 sm:mt-12 reveal-init stagger-delay-3 ${plataformaInView ? "reveal-visible" : ""
                }`}
            >
              <InteractivePlatformTabs />
            </div>
          </Container>
        </section>

        {/* ============================================================== */}
        {/* SEÇÃO 4 — INTELIGÊNCIA ARTIFICIAL & JORNADA EM 5 ETAPAS        */}
        {/* ============================================================== */}
        <section
          ref={iaRef}
          className="border-t border-white/8 bg-[#080808] py-20 sm:py-28"
          id="inteligencia-artificial"
        >
          <Container size="wide">
            {/* Cabeçalho da Seção */}
            <div className="mx-auto max-w-4xl text-center">
              <div className={`reveal-init stagger-delay-1 ${iaInView ? "reveal-visible" : ""}`}>
                <SectionBadge>Atendimento Inteligente no WhatsApp</SectionBadge>
              </div>

              <h2
                className={`mt-4 font-display font-semibold text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.12] text-white tracking-[-0.025em] reveal-init stagger-delay-2 ${iaInView ? "reveal-visible" : ""
                  }`}
              >
                A inteligência artificial prepara o atendimento.{" "}
                <span className="text-primary block mt-1 sm:inline">
                  Seu vendedor assume com contexto.
                </span>
              </h2>

              <p
                className={`mt-4 font-sans text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)] reveal-init stagger-delay-3 ${iaInView ? "reveal-visible" : ""
                  }`}
              >
                Enquanto a IA conduz o primeiro contato e reúne informações importantes, sua equipe comercial pode concentrar esforços na negociação.
              </p>

              {/* Diferenciação Comercial Clara: IA assiste, vendedor negocia */}
              <div
                className={`mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-accent)] bg-[#141417] px-4 py-2.5 text-xs sm:text-sm font-medium text-white reveal-init stagger-delay-3 ${iaInView ? "reveal-visible" : ""
                  }`}
              >
                <Sparkles className="h-4 w-4 text-primary shrink-0" />
                <span>A IA não substitui seu vendedor: ela realiza a triagem inicial e entrega o contexto organizado para o fechamento.</span>
              </div>
            </div>

            {/* Grid Amplo: Vídeo em Protagonismo (7/8 cols) + Linha Narrativa das 5 Etapas (5/4 cols) */}
            <div className="mt-12 sm:mt-14 grid items-start gap-8 lg:grid-cols-12 xl:gap-10">
              {/* Coluna do Vídeo com Máximo Destaque Visual */}
              <div
                className={`min-w-0 lg:col-span-7 xl:col-span-7 flex flex-col gap-4 reveal-init stagger-delay-2 ${iaInView ? "reveal-visible" : ""
                  }`}
              >
                <AiDemoVideoPlayer className="w-full" />
                <p className="font-mono text-[11px] text-[var(--text-muted)] text-center sm:text-left">
                  Gravação real da interface de conversas do NC CRM com atendimento inicial via IA (dados ilustrativos).
                </p>
              </div>

              {/* Coluna da Jornada Comercial Conectada em 5 Etapas */}
              <div className="min-w-0 lg:col-span-5 xl:col-span-5 flex flex-col justify-between space-y-5">
                <div
                  className={`reveal-init stagger-delay-3 ${iaInView ? "reveal-visible" : ""
                    }`}
                >
                  <div className="text-xs font-mono uppercase tracking-[0.08em] text-primary font-semibold pb-3 flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Jornada do Atendimento com IA</span>
                  </div>

                  <ol className="relative space-y-2.5 before:pointer-events-none before:absolute before:left-[23px] before:top-6 before:bottom-6 before:w-px before:bg-white/10">
                    {[
                      {
                        num: "01",
                        icon: MessageSquare,
                        title: "Resposta inicial sobre o veículo de interesse",
                        desc: "Acolhimento imediato no WhatsApp com confirmação do modelo e disponibilidade de estoque.",
                      },
                      {
                        num: "02",
                        icon: Target,
                        title: "Identificação da condição de pagamento e entrada",
                        desc: "Levantamento prévio se o comprador busca financiamento ou pagamento à vista.",
                      },
                      {
                        num: "03",
                        icon: Car,
                        title: "Levantamento do veículo usado na troca",
                        desc: "Coleta de modelo, ano e detalhes do carro para agilizar a avaliação comercial.",
                      },
                      {
                        num: "04",
                        icon: Database,
                        title: "Registro das informações no CRM",
                        desc: "Todas as respostas ficam registradas e organizadas na ficha da oportunidade.",
                      },
                      {
                        num: "05",
                        icon: Users,
                        title: "Transferência contextualizada para o vendedor",
                        desc: "O vendedor assume a negociação pronto para avançar, sem repetir perguntas ao cliente.",
                      },
                    ].map((step) => {
                      const StepIcon = step.icon;
                      const isHighlighted = activeAiStep === step.num;
                      return (
                        <li key={step.num}>
                          <button
                            type="button"
                            onClick={() => setActiveAiStep(step.num)}
                            onMouseEnter={() => setActiveAiStep(step.num)}
                            onFocus={() => setActiveAiStep(step.num)}
                            aria-current={isHighlighted ? "step" : undefined}
                            className={`relative flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              isHighlighted
                                ? "border-[var(--border-accent)] bg-[#141418]"
                                : "border-white/8 bg-[#101013] hover:border-white/16"
                            }`}
                          >
                            <span
                              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${
                                isHighlighted
                                  ? "border-primary/50 bg-primary/18 text-white"
                                  : "border-white/12 bg-[#16161a] text-primary"
                              }`}
                            >
                              {step.num}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <StepIcon
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    isHighlighted ? "text-primary" : "text-white/50"
                                  }`}
                                />
                                <h3 className="font-display font-semibold text-sm text-white leading-snug">
                                  {step.title}
                                </h3>
                              </div>
                              <p className="font-sans text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                                {step.desc}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="pt-1">
                  <TrialCtaButton
                    position="ai_section"
                    label="QUERO MEUS 7 DIAS GRÁTIS"
                    className="w-full h-12 sm:h-13 text-xs sm:text-sm font-semibold"
                  />
                  <p className="text-xs text-[var(--text-muted)] text-center mt-2">
                    {commercialExperience.showFutureQuizMicrocopy
                      ? QUIZ_CTA_MICROCOPY
                      : "Ativação rápida dos seus 7 dias gratuitos pelo WhatsApp."}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================== */}
        {/* SEÇÃO 5 — LEAD MAGNET (DISPONÍVEL APENAS EM PREVIEW LOCAL)     */}
        {/* ============================================================== */}
        {commercialExperience.showLeadMagnetSection && (
          <LeadMagnetSection isPreviewMode={commercialExperience.isPreviewMode} />
        )}

        {/* ============================================================== */}
        {/* SEÇÃO 8 — OFERTA E TESTE GRATUITO (REFORÇADA)                */}
        {/* ============================================================== */}
        <section
          ref={ofertaRef}
          className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-20 sm:py-28 text-center"
          id="teste"
        >
          <div className="pointer-events-none absolute inset-0 bg-radial-vignette" aria-hidden="true" />
          <Container className="relative z-10 max-w-3xl">
            <div className={`reveal-init stagger-delay-1 ${ofertaInView ? "reveal-visible" : ""}`}>
              <SectionBadge>Teste na Sua Loja</SectionBadge>
            </div>

            <h2
              className={`mt-4 font-display font-semibold text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.12] tracking-[-0.025em] text-white reveal-init stagger-delay-2 ${ofertaInView ? "reveal-visible" : ""
                }`}
            >
              Coloque a inteligência artificial{" "}
              <span className="text-primary">para trabalhar na sua loja.</span>
            </h2>

            {/* Destaque 7 DIAS GRÁTIS */}
            <div
              className={`mt-6 inline-flex items-center gap-3 rounded-2xl border border-[var(--border-accent)] bg-[#141418] px-8 py-4 font-display font-bold text-3xl sm:text-4xl md:text-5xl text-primary tracking-tight shadow-glow reveal-init stagger-delay-3 ${ofertaInView ? "reveal-visible" : ""
                }`}
            >
              <span>7 DIAS GRÁTIS</span>
            </div>

            <p
              className={`mt-6 font-sans text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] reveal-init stagger-delay-4 ${ofertaInView ? "reveal-visible" : ""
                }`}
            >
              Conheça na prática como o NC CRM pode ajudar a organizar seu atendimento e preparar melhores oportunidades para seus vendedores.
            </p>

            {/* Duplo Benefício Condicional (somente quando preview/novo fluxo estiver ativo) */}
            {commercialExperience.showDualBenefit && (
              <div className="mt-7">
                <DualBenefitSummary />
              </div>
            )}

            <div
              className={`mt-8 flex flex-col items-center justify-center gap-3 reveal-init stagger-delay-4 ${ofertaInView ? "reveal-visible" : ""
                }`}
            >
              <TrialCtaButton
                position="final"
                label="QUERO MEUS 7 DIAS GRÁTIS"
                className="h-13 sm:h-14 px-8 text-xs sm:text-sm font-semibold"
              />
              <span className="text-xs text-[var(--text-muted)] font-sans">
                {commercialExperience.showFutureQuizMicrocopy
                  ? QUIZ_CTA_MICROCOPY
                  : "Ativação assistida pelo WhatsApp oficial para colocar sua loja para rodar rápido."}
              </span>
            </div>
          </Container>
        </section>

        {/* ============================================================== */}
        {/* SEÇÃO FAQ — DÚVIDAS FREQUENTES                               */}
        {/* ============================================================== */}
        <section
          ref={faqRef}
          className="border-t border-white/8 bg-[#0a0a0c] py-20 sm:py-28"
          id="duvidas"
        >
          <Container className="max-w-4xl">
            <div className="text-center">
              <div className={`reveal-init stagger-delay-1 ${faqInView ? "reveal-visible" : ""}`}>
                <SectionBadge>Perguntas Frequentes</SectionBadge>
              </div>

              <h2
                className={`mt-4 font-display font-semibold text-[clamp(1.75rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.025em] text-white reveal-init stagger-delay-2 ${faqInView ? "reveal-visible" : ""
                  }`}
              >
                Dúvidas frequentes sobre o{" "}
                <span className="text-primary">{CRM_CONFIG.productName}</span>
              </h2>

              <p
                className={`mt-3 font-sans text-sm sm:text-base text-[var(--text-secondary)] reveal-init stagger-delay-3 ${faqInView ? "reveal-visible" : ""
                  }`}
              >
                Tudo o que você precisa saber antes de iniciar seus 7 dias grátis.
              </p>
            </div>

            <div
              className={`mt-10 sm:mt-12 rounded-2xl nc-vsl-shell p-5 sm:p-8 reveal-init stagger-delay-3 ${faqInView ? "reveal-visible" : ""
                }`}
            >
              <Accordion type="single" collapsible className="w-full space-y-3">
                {visibleFaqItems.map((item, idx) => (
                  <AccordionItem
                    key={item.question}
                    value={`faq-${idx}`}
                    className="border border-white/8 rounded-xl bg-[#131317] px-4 sm:px-5 data-[state=open]:border-[var(--border-accent)] hover:border-white/16 transition-colors duration-200"
                  >
                    <AccordionTrigger className="text-left font-display font-semibold text-sm sm:text-base text-white hover:text-primary transition-colors py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-lg">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pb-4 pt-1">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Container>
        </section>
      </main>

      {/* ============================================================== */}
      {/* FOOTER EXECUTIVO                                              */}
      {/* ============================================================== */}
      <footer className="relative bg-[#050507] pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] text-sm text-[var(--text-muted)]">
        <div className="nc-section-divider absolute inset-x-0 top-0" aria-hidden="true" />
        <Container className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col items-center md:items-start gap-2.5">
            <Logo className="h-8" />
            <span className="text-xs font-mono text-white/60">
              {CRM_CONFIG.productName} • Ecossistema NC Performance Suite
            </span>
          </div>

          <nav aria-label="Documentos legais" className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-wider text-[var(--text-muted)]">
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider bg-transparent border-0 p-1 text-xs font-semibold text-[var(--text-muted)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider bg-transparent border-0 p-1 text-xs font-semibold text-[var(--text-muted)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("lgpd")}
              className="hover:text-white transition-colors cursor-pointer uppercase tracking-wider bg-transparent border-0 p-1 text-xs font-semibold text-[var(--text-muted)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Conformidade LGPD
            </button>
          </nav>

          {commercialExperience.enableQuizRedirect ? (
            <TrialCtaButton
              position="footer"
              variant="outline"
              label="Solicitar acesso ao NC CRM"
              className="h-10 px-5 text-xs font-semibold normal-case tracking-normal"
            />
          ) : (
            <a
              href={getOfficialWhatsAppTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-white font-semibold hover:text-primary transition-colors text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span>Central WhatsApp: {CRM_CONFIG.formattedWhatsAppNumber}</span>
            </a>
          )}
        </Container>

        <Container className="mt-8 border-t border-white/6 pt-6 text-center text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {CRM_CONFIG.productName} • Integrado ao ecossistema NC Performance Suite by NC Agência. Todos os direitos reservados.
          </p>
          <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
            {CRM_CONFIG.tagline}
          </p>
        </Container>
      </footer>

      {/* Modais Legais (Termos, Privacidade e LGPD) */}
      <LegalModals activeModal={legalModal} onClose={() => setLegalModal(null)} />
    </TrialProvider>
  );
}
