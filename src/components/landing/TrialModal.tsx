import React, { createContext, useContext, useState, type ReactNode } from "react";
import {
  CRM_CONFIG,
  getOfficialWhatsAppTrialUrl,
  openOfficialWhatsAppTrial,
} from "@/config/platform";
import {
  resolveCommercialExperience,
  type CommercialExperienceState,
} from "@/config/leadMagnet";
import { buildQuizPreviewUrl } from "@/features/quiz/attribution";
import { QUIZ_ORIGINS, type QuizOrigin } from "@/features/quiz/types";
import { trackEvent, type CtaPosition } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export type CommercialCtaTarget =
  | { kind: "external_whatsapp"; href: string; origin: QuizOrigin }
  | { kind: "internal_quiz"; href: string; origin: QuizOrigin };

export function mapCtaPositionToQuizOrigin(position: CtaPosition): QuizOrigin {
  if ((QUIZ_ORIGINS as readonly string[]).includes(position)) {
    return position as QuizOrigin;
  }
  return "direct";
}

/**
 * Função pura de resolução de destino comercial com base no modo efetivo.
 */
export function resolveCommercialCtaTarget(
  position: CtaPosition,
  experience: CommercialExperienceState,
  currentSearch = ""
): CommercialCtaTarget {
  const origin = mapCtaPositionToQuizOrigin(position);
  if (experience.enableQuizRedirect) {
    return {
      kind: "internal_quiz",
      href: buildQuizPreviewUrl(origin, currentSearch, experience.isPreviewMode),
      origin,
    };
  }
  return {
    kind: "external_whatsapp",
    href: getOfficialWhatsAppTrialUrl(),
    origin,
  };
}

interface TrialContextType {
  openTrial: (position?: CtaPosition) => void;
  closeTrial: () => void;
  whatsAppUrl: string;
  experience: CommercialExperienceState;
  resolveCtaTarget: (position: CtaPosition) => CommercialCtaTarget;
  onNavigateInternal?: ((href: string) => void) | undefined;
}

const DEFAULT_EXPERIENCE = resolveCommercialExperience("", false);

const TrialContext = createContext<TrialContextType>({
  openTrial: () => {},
  closeTrial: () => {},
  whatsAppUrl: getOfficialWhatsAppTrialUrl(),
  experience: DEFAULT_EXPERIENCE,
  resolveCtaTarget: (position) =>
    resolveCommercialCtaTarget(position, DEFAULT_EXPERIENCE, ""),
});

export const useTrial = () => useContext(TrialContext);

export interface TrialFormData {
  name: string;
  storeName: string;
  whatsapp: string;
  stockRange: string;
}

/**
 * Função utilitária mantida para testes automatizados e integrações estruturadas
 */
export function buildTrialWhatsAppMessage(data?: TrialFormData): string {
  if (!data || (!data.name && !data.storeName && !data.whatsapp && !data.stockRange)) {
    return CRM_CONFIG.officialTrialMessage;
  }
  const lines = [
    `Olá, equipe do *${CRM_CONFIG.productName}* (${CRM_CONFIG.signature})! 🚗⚡`,
    `Gostaria de iniciar meu *teste gratuito de ${CRM_CONFIG.trialDays} dias* na plataforma.`,
    "",
    `👤 *Responsável:* ${data.name || "Não informado"}`,
    `🏢 *Loja / Revenda:* ${data.storeName || "Não informada"}`,
    `📱 *WhatsApp:* ${data.whatsapp || "Não informado"}`,
    `🚘 *Veículos no pátio:* ${data.stockRange || "Não informado"}`,
    "",
    "Aguardo as instruções para liberação do acesso e configuração da IA da minha loja.",
  ];
  return lines.join("\n");
}

interface TrialProviderProps {
  children: ReactNode;
  experience?: CommercialExperienceState;
  onNavigateInternal?: (href: string) => void;
}

export function TrialProvider({
  children,
  experience = DEFAULT_EXPERIENCE,
  onNavigateInternal,
}: TrialProviderProps) {
  const whatsAppUrl = getOfficialWhatsAppTrialUrl();
  const [clientSearch] = useState(() =>
    typeof window !== "undefined" ? window.location.search : ""
  );

  const resolveCtaTarget = (position: CtaPosition): CommercialCtaTarget => {
    const search =
      typeof window !== "undefined" ? window.location.search : clientSearch;
    return resolveCommercialCtaTarget(position, experience, search);
  };

  const openTrial = (pos: CtaPosition = "hero") => {
    const target = resolveCtaTarget(pos);
    trackEvent(
      "click_trial_cta",
      { position: pos, destination: target.kind },
      { isDemonstrative: experience.isPreviewMode }
    );
    if (target.kind === "internal_quiz") {
      if (onNavigateInternal) {
        onNavigateInternal(target.href);
      } else if (typeof window !== "undefined") {
        window.location.assign(target.href);
      }
      return;
    }
    openOfficialWhatsAppTrial();
  };

  const closeTrial = () => {};

  return (
    <TrialContext.Provider
      value={{
        openTrial,
        closeTrial,
        whatsAppUrl,
        experience,
        resolveCtaTarget,
        onNavigateInternal,
      }}
    >
      {children}
    </TrialContext.Provider>
  );
}

export function TrialCtaButton({
  label = "TESTAR GRÁTIS POR 7 DIAS",
  position = "hero",
  className = "",
  variant = "primary",
  onAfterClick,
}: {
  label?: string;
  position?: CtaPosition;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  onAfterClick?: () => void;
}) {
  const { experience, resolveCtaTarget, onNavigateInternal } = useTrial();
  const target = resolveCtaTarget(position);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent(
      "click_trial_cta",
      { position, destination: target.kind },
      { isDemonstrative: experience.isPreviewMode }
    );
    if (target.kind === "internal_quiz" && onNavigateInternal) {
      e.preventDefault();
      onNavigateInternal(target.href);
    }
    onAfterClick?.();
  };

  const linkProps =
    target.kind === "internal_quiz"
      ? { href: target.href }
      : {
          href: target.href,
          target: "_blank" as const,
          rel: "noopener noreferrer",
        };

  if (variant === "outline") {
    return (
      <a
        {...linkProps}
        data-cta-position={position}
        onClick={handleClick}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 font-sans text-xs sm:text-sm font-semibold text-white/95 btn-interaction hover:bg-white/10 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] cursor-pointer whitespace-nowrap",
          className
        )}
      >
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "secondary") {
    return (
      <a
        {...linkProps}
        data-cta-position={position}
        onClick={handleClick}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#141417] px-6 font-sans text-xs sm:text-sm font-semibold text-white btn-interaction hover:bg-white/10 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] cursor-pointer whitespace-nowrap",
          className
        )}
      >
        <span>{label}</span>
        <ChevronRight className="h-4 w-4 text-primary shrink-0" />
      </a>
    );
  }

  return (
    <a
      {...linkProps}
      data-cta-position={position}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary-cta)] px-6 sm:px-7 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow btn-interaction hover:bg-[var(--primary-cta-hover)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] cursor-pointer whitespace-nowrap",
        className
      )}
    >
      <span>{label}</span>
      <ChevronRight className="h-4 w-4 shrink-0" />
    </a>
  );
}
