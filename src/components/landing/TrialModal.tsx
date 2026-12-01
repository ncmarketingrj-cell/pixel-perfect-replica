import React, { createContext, useContext, type ReactNode } from "react";
import {
  CRM_CONFIG,
  getOfficialWhatsAppTrialUrl,
  openOfficialWhatsAppTrial,
} from "@/config/platform";
import { trackEvent, type CtaPosition } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface TrialContextType {
  openTrial: (position?: CtaPosition) => void;
  closeTrial: () => void;
  whatsAppUrl: string;
}

const TrialContext = createContext<TrialContextType>({
  openTrial: () => {},
  closeTrial: () => {},
  whatsAppUrl: getOfficialWhatsAppTrialUrl(),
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

export function TrialProvider({ children }: { children: ReactNode }) {
  const whatsAppUrl = getOfficialWhatsAppTrialUrl();

  const openTrial = (pos: CtaPosition = "hero") => {
    trackEvent("click_trial_cta", { position: pos });
    openOfficialWhatsAppTrial();
  };

  const closeTrial = () => {};

  return (
    <TrialContext.Provider value={{ openTrial, closeTrial, whatsAppUrl }}>
      {children}
    </TrialContext.Provider>
  );
}

export function TrialCtaButton({
  label = "TESTAR GRÁTIS POR 7 DIAS",
  position = "hero",
  className = "",
  variant = "primary",
}: {
  label?: string;
  position?: CtaPosition;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}) {
  const { whatsAppUrl, openTrial } = useTrial();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("click_trial_cta", { position });
  };

  if (variant === "outline") {
    return (
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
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
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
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
      href={whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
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
