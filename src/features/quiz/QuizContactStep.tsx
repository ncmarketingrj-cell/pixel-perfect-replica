import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, FlaskConical, ShieldCheck } from "lucide-react";
import {
  contactStepSchema,
  formatWhatsAppMask,
  type ContactFormValues,
} from "./schemas";
import type { QuizContactData } from "./types";

interface QuizContactStepProps {
  isSubmitting: boolean;
  isHomologation?: boolean;
  onSubmit: (data: QuizContactData, isSyntheticDemo: boolean) => void;
}

const SYNTHETIC_DEMO_CONTACT: ContactFormValues = {
  fullName: "Carlos Exemplo (Homologação)",
  storeName: "Auto Prime Demonstração",
  whatsapp: "(21) 99000-0000",
  email: "homologacao@exemplo.invalid",
  instagram: "@autoprime.demo",
};

export function QuizContactStep({
  isSubmitting,
  isHomologation = true,
  onSubmit,
}: QuizContactStepProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactStepSchema),
    defaultValues: {
      fullName: "",
      storeName: "",
      whatsapp: "",
      email: "",
      instagram: "",
    },
  });

  const handleFillSynthetic = () => {
    setValue("fullName", SYNTHETIC_DEMO_CONTACT.fullName, { shouldValidate: true });
    setValue("storeName", SYNTHETIC_DEMO_CONTACT.storeName, { shouldValidate: true });
    setValue("whatsapp", SYNTHETIC_DEMO_CONTACT.whatsapp, { shouldValidate: true });
    setValue("email", SYNTHETIC_DEMO_CONTACT.email ?? "", { shouldValidate: true });
    setValue("instagram", SYNTHETIC_DEMO_CONTACT.instagram ?? "", { shouldValidate: true });
  };

  const onValidSubmit = (values: ContactFormValues) => {
    const parsed = contactStepSchema.parse(values);
    const isSynthetic =
      parsed.fullName === SYNTHETIC_DEMO_CONTACT.fullName ||
      parsed.whatsapp === SYNTHETIC_DEMO_CONTACT.whatsapp;
    onSubmit(
      {
        fullName: parsed.fullName,
        storeName: parsed.storeName,
        whatsapp: parsed.whatsapp,
        email: parsed.email || undefined,
        instagram: parsed.instagram || undefined,
      },
      isSynthetic
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onValidSubmit)}
      noValidate
      className="space-y-4"
      aria-label="Etapa 5 — Dados de contato em modo de homologação"
    >
      {/* Aviso explícito de homologação sem captura real de dados */}
      {isHomologation && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[var(--border-accent)] bg-[#141419] px-4 py-3 text-xs">
          <div className="flex items-start gap-2.5 text-[var(--text-secondary)]">
            <FlaskConical className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Modo de homologação local:</strong> não informe dados pessoais reais. Utilize o preenchimento sintético ao lado — nenhum dado é enviado ou salvo nesta fase.
            </span>
          </div>
          <button
            type="button"
            onClick={handleFillSynthetic}
            className="shrink-0 rounded-lg border border-white/15 bg-white/6 px-3 py-1.5 font-mono text-[11px] font-medium text-white hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            Preencher dados fictícios
          </button>
        </div>
      )}

      {/* Nome completo */}
      <div className="space-y-1.5">
        <label
          htmlFor="quiz-full-name"
          className="block font-sans text-xs sm:text-[13px] font-medium text-white"
        >
          Nome completo <span className="text-primary">*</span>
        </label>
        <input
          id="quiz-full-name"
          type="text"
          autoComplete="name"
          placeholder="Ex.: Roberto Silva"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "quiz-full-name-error" : undefined}
          {...register("fullName")}
          className="h-12 w-full rounded-xl border border-white/12 bg-[#111115] px-4 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        {errors.fullName && (
          <p id="quiz-full-name-error" role="alert" className="text-xs text-primary">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Nome da loja */}
      <div className="space-y-1.5">
        <label
          htmlFor="quiz-store-name"
          className="block font-sans text-xs sm:text-[13px] font-medium text-white"
        >
          Nome da loja <span className="text-primary">*</span>
        </label>
        <input
          id="quiz-store-name"
          type="text"
          autoComplete="organization"
          placeholder="Ex.: Auto Prime Seminovos"
          aria-invalid={Boolean(errors.storeName)}
          aria-describedby={errors.storeName ? "quiz-store-name-error" : undefined}
          {...register("storeName")}
          className="h-12 w-full rounded-xl border border-white/12 bg-[#111115] px-4 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        {errors.storeName && (
          <p id="quiz-store-name-error" role="alert" className="text-xs text-primary">
            {errors.storeName.message}
          </p>
        )}
      </div>

      {/* WhatsApp com máscara brasileira */}
      <div className="space-y-1.5">
        <label
          htmlFor="quiz-whatsapp"
          className="block font-sans text-xs sm:text-[13px] font-medium text-white"
        >
          WhatsApp com DDD <span className="text-primary">*</span>
        </label>
        <input
          id="quiz-whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(21) 99000-0000"
          aria-invalid={Boolean(errors.whatsapp)}
          aria-describedby={errors.whatsapp ? "quiz-whatsapp-error" : undefined}
          {...register("whatsapp", {
            onChange: (e) => {
              const masked = formatWhatsAppMask(e.target.value);
              setValue("whatsapp", masked, { shouldValidate: false });
            },
          })}
          className="h-12 w-full rounded-xl border border-white/12 bg-[#111115] px-4 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        {errors.whatsapp && (
          <p id="quiz-whatsapp-error" role="alert" className="text-xs text-primary">
            {errors.whatsapp.message}
          </p>
        )}
      </div>

      {/* Campos opcionais */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="quiz-email"
            className="block font-sans text-xs sm:text-[13px] font-medium text-[var(--text-secondary)]"
          >
            E-mail <span className="text-[var(--text-muted)] font-normal">(opcional)</span>
          </label>
          <input
            id="quiz-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="contato@sualoja.com.br"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quiz-email-error" : undefined}
            {...register("email")}
            className="h-12 w-full rounded-xl border border-white/12 bg-[#111115] px-4 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {errors.email && (
            <p id="quiz-email-error" role="alert" className="text-xs text-primary">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="quiz-instagram"
            className="block font-sans text-xs sm:text-[13px] font-medium text-[var(--text-secondary)]"
          >
            Instagram da loja{" "}
            <span className="text-[var(--text-muted)] font-normal">(opcional)</span>
          </label>
          <input
            id="quiz-instagram"
            type="text"
            placeholder="@sualoja"
            aria-invalid={Boolean(errors.instagram)}
            aria-describedby={errors.instagram ? "quiz-instagram-error" : undefined}
            {...register("instagram")}
            className="h-12 w-full rounded-xl border border-white/12 bg-[#111115] px-4 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {errors.instagram && (
            <p id="quiz-instagram-error" role="alert" className="text-xs text-primary">
              {errors.instagram.message}
            </p>
          )}
        </div>
      </div>

      {/* Submissão */}
      <div className="pt-2 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-cta)] px-6 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white shadow-glow btn-interaction hover:bg-[var(--primary-cta-hover)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0f] disabled:opacity-60 cursor-pointer"
        >
          <span>{isSubmitting ? "Processando simulação..." : "Concluir qualificação"}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-[11px] text-[var(--text-muted)]">
          <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>Dados mantidos apenas em memória nesta simulação local (sem envio externo).</span>
        </p>
      </div>
    </form>
  );
}
