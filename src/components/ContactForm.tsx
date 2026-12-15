"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2, Mail, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import { useLanguage, tr } from "@/lib/language-context";
import { localizedHref } from "@/lib/localized-href";
import {
  COUNTRIES,
  MAX_MESSAGE_LENGTH,
  MIN_MESSAGE_LENGTH,
  OTHER_COUNTRY,
  SUBJECTS,
  formatPhone,
  isValidEmail,
  isValidMessage,
  isValidName,
  isValidPhone,
  isValidSubject,
  maskEmail,
  maskName,
  toInternationalPhone,
} from "@/lib/contact/validation";

type Status = "idle" | "loading" | "success" | "error" | "rate_limited";

const EMPTY = {
  name: "",
  email: "",
  countryCode: "+55",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

type Field = "name" | "email" | "phone" | "subject" | "message" | "consent";
const FIELDS: Field[] = ["name", "email", "phone", "subject", "message", "consent"];

const inputClass = (invalid: boolean) =>
  `w-full rounded-xl bg-white/5 border px-4 py-3 text-base text-white placeholder:text-zinc-400 focus:outline-none transition-colors ${
    invalid
      ? "border-red-500/60 focus:border-red-500/60"
      : "border-white/10 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/25"
  }`;

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1 text-xs text-red-400">
      {children}
    </p>
  );
}

export default function ContactForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { lang } = useLanguage();
  const t = (pt: string, en: string) => tr(lang, { pt, en });

  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  // E-mail bem formado, mas cujo domínio o servidor verificou que não recebe mensagens.
  const [rejectedEmail, setRejectedEmail] = useState<string | null>(null);
  const formLoadedAt = useRef(Date.now());

  const set = (patch: Partial<typeof EMPTY>) => setValues((current) => ({ ...current, ...patch }));
  const touch = (field: Field) => setTouched((current) => ({ ...current, [field]: true }));

  const { name, email, countryCode, phone, subject, message, consent } = values;
  const valid: Record<Field, boolean> = {
    name: isValidName(name),
    email: isValidEmail(email) && email !== rejectedEmail,
    phone: isValidPhone(phone, countryCode),
    subject: isValidSubject(subject),
    message: isValidMessage(message),
    consent,
  };
  const showError = (field: Field) => Boolean(touched[field]) && !valid[field];
  const errorProps = (field: Field) => ({
    "aria-required": true,
    "aria-invalid": showError(field),
    "aria-describedby": showError(field) ? `contact-${field}-error` : undefined,
    onBlur: () => touch(field),
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const form = event.currentTarget;

    setTouched(Object.fromEntries(FIELDS.map((field) => [field, true])));
    const firstInvalid = FIELDS.find((field) => !valid[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email,
          phone: toInternationalPhone(phone, countryCode),
          subject,
          message: message.trim(),
          company: new FormData(form).get("company"),
          lang,
          formLoadedAt: formLoadedAt.current,
        }),
      });

      if (res.status === 429) {
        setStatus("rate_limited");
        return;
      }
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { field?: string } | null;
        if (body?.field === "email") {
          setRejectedEmail(email);
          setStatus("idle");
          form.querySelector<HTMLElement>("#contact-email")?.focus();
          return;
        }
        throw new Error("failed");
      }

      setStatus("success");
      onSuccess?.();
      setValues(EMPTY);
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  const country = COUNTRIES.find(({ code }) => code === countryCode);

  return (
    // noValidate: as mensagens são as nossas, no idioma do site, e não os balões do navegador.
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="contact-name" className="sr-only">
          {t("Nome", "Name")}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          autoCapitalize="characters"
          value={name}
          onChange={(event) => set({ name: maskName(event.target.value) })}
          placeholder={t("Seu nome", "Your name")}
          className={inputClass(showError("name"))}
          {...errorProps("name")}
        />
        {showError("name") && (
          <FieldError id="contact-name-error">{t("Digite um nome válido", "Enter a valid name")}</FieldError>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="sr-only">
          E-mail
        </label>
        {/* type="text": em type="email" o navegador mexe no cursor quando a máscara altera o valor. */}
        <input
          id="contact-email"
          name="email"
          type="text"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="characters"
          spellCheck={false}
          value={email}
          onChange={(event) => set({ email: maskEmail(event.target.value) })}
          placeholder={t("Seu e-mail", "Your email")}
          className={inputClass(showError("email"))}
          {...errorProps("email")}
        />
        {showError("email") && (
          <FieldError id="contact-email-error">
            {email !== "" && email === rejectedEmail
              ? t(
                  "Esse domínio não recebe e-mails — confira o que vem depois do @",
                  "That domain doesn't accept email — check what comes after the @"
                )
              : t("Digite um e-mail válido", "Enter a valid email")}
          </FieldError>
        )}
      </div>

      <div>
        <div className="flex gap-2">
          <label htmlFor="contact-country-code" className="sr-only">
            {t("Código do país", "Country code")}
          </label>
          <div className="relative w-[108px] shrink-0 sm:w-[128px]">
            <select
              id="contact-country-code"
              name="countryCode"
              value={countryCode}
              onChange={(event) =>
                set({ countryCode: event.target.value, phone: formatPhone(phone, event.target.value) })
              }
              className="w-full appearance-none rounded-xl bg-white/5 border border-white/10 pl-3 pr-7 sm:pl-4 sm:pr-9 py-3 text-base text-white focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/25 transition-colors"
            >
              {COUNTRIES.map(({ code, flag }) => (
                <option key={code} value={code} className="bg-zinc-900">
                  {flag}&nbsp;&nbsp;{code}
                </option>
              ))}
              <option value={OTHER_COUNTRY} className="bg-zinc-900">
                🌐&nbsp;&nbsp;{t("OUTRO", "OTHER")}
              </option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          </div>

          <label htmlFor="contact-phone" className="sr-only">
            {t("Telefone com DDD", "Phone number")}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => set({ phone: formatPhone(event.target.value, countryCode) })}
            placeholder={country?.example ?? t("+ código do país e número", "+ country code and number")}
            className={`min-w-0 max-sm:px-3 ${inputClass(showError("phone"))}`}
            {...errorProps("phone")}
          />
        </div>
        {showError("phone") && (
          <FieldError id="contact-phone-error">
            {countryCode === "+55"
              ? t("Digite um telefone válido, com DDD", "Enter a valid phone number, with area code")
              : t("Digite um telefone válido", "Enter a valid phone number")}
          </FieldError>
        )}
      </div>

      <div>
        <label htmlFor="contact-subject" className="sr-only">
          {t("Assunto", "Subject")}
        </label>
        <div className="relative">
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(event) => set({ subject: event.target.value })}
            className={`appearance-none pr-10 ${inputClass(showError("subject"))} ${subject ? "" : "!text-zinc-400"}`}
            {...errorProps("subject")}
          >
            <option value="" disabled hidden>
              {t("Assunto", "Subject")}
            </option>
            {SUBJECTS.map(({ id, label }) => (
              <option key={id} value={id} className="bg-zinc-900 text-white">
                {tr(lang, label).toLocaleUpperCase(lang === "pt" ? "pt-BR" : "en-US")}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        </div>
        {showError("subject") && (
          <FieldError id="contact-subject-error">{t("Escolha um assunto", "Choose a subject")}</FieldError>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">
          {t("Mensagem", "Message")}
        </label>
        <textarea
          id="contact-message"
          name="message"
          maxLength={MAX_MESSAGE_LENGTH}
          rows={3}
          value={message}
          onChange={(event) => set({ message: event.target.value })}
          placeholder={t(
            "Digite sua mensagem e em breve te respondo",
            "Type your message and I'll get back to you soon"
          )}
          className={`block resize-none ${inputClass(showError("message"))}`}
          {...errorProps("message")}
        />
        <p
          id={showError("message") ? "contact-message-error" : undefined}
          className={`mt-1 text-right text-xs ${
            showError("message") ? "text-red-400" : !message || valid.message ? "text-zinc-400" : "text-amber-400"
          }`}
        >
          {message.trim().length}/{MIN_MESSAGE_LENGTH} {t("caracteres mínimos", "minimum characters")}
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-consent"
          className="flex items-start gap-3 text-[13px] lg:gap-2.5 lg:text-xs text-zinc-400 leading-relaxed cursor-pointer"
        >
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => set({ consent: event.target.checked })}
            className="mt-px h-5 w-5 lg:mt-0.5 lg:h-4 lg:w-4 shrink-0 rounded border-white/20 bg-white/5 accent-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
            {...errorProps("consent")}
          />
          <span>
            {t("Li e concordo com a ", "I've read and agree to the ")}
            <Link
              href={localizedHref("/privacidade", lang === "en")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-300 underline underline-offset-2 hover:text-violet-200"
            >
              {t("Política de Privacidade", "Privacy Policy")}
            </Link>
            {t(
              ". Seus dados serão usados só para eu te responder — nada de spam, prometo 🙂",
              ". Your data will only be used so I can reply to you — no spam, promise 🙂"
            )}
          </span>
        </label>
        {showError("consent") && (
          <FieldError id="contact-consent-error">
            {t("Marque a caixinha para enviar", "Check the box to send")}
          </FieldError>
        )}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-bold shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:shadow-[0_0_50px_rgba(168,85,247,0.5)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        {status === "loading"
          ? t("Enviando...", "Sending...")
          : t("Enviar mensagem", "Send message")}
      </motion.button>

      <div aria-live="polite">
        {status === "success" && (
          <p className="flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {t("Mensagem enviada! Responderei em breve.", "Message sent! I'll get back to you soon.")}
          </p>
        )}
        {(status === "error" || status === "rate_limited") && (
          <p className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {status === "rate_limited"
              ? t(
                  "Você enviou várias mensagens em pouco tempo. Tente de novo em 10 minutos.",
                  "You've sent several messages in a short time. Try again in 10 minutes."
                )
              : t(
                  "Não consegui enviar agora. Tente de novo ou escreva para contato@fcopts.com.br.",
                  "Couldn't send it right now. Try again or write to contato@fcopts.com.br."
                )}
          </p>
        )}
      </div>
    </form>
  );
}
