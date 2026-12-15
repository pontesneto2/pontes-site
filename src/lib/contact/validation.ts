import type { Bilingual } from "@/lib/language-context";

/**
 * Máscaras e regras do formulário de contato. Fonte única: o ContactForm usa para dar
 * feedback e o /api/contact usa de novo no servidor, que é quem de fato garante as regras.
 */

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 200;
export const MIN_MESSAGE_LENGTH = 20;
export const MAX_MESSAGE_LENGTH = 5000;

// ── Assunto ──────────────────────────────────────────────────────────────────
export const SUBJECTS = [
  { id: "curriculo", label: { pt: "Solicitar currículo", en: "Request résumé" } },
  { id: "orcamento", label: { pt: "Solicitar orçamento", en: "Request a quote" } },
  { id: "proposta", label: { pt: "Propostas de emprego/projeto", en: "Job/project offers" } },
] as const satisfies ReadonlyArray<{ id: string; label: Bilingual }>;

export type SubjectId = (typeof SUBJECTS)[number]["id"];

export function isValidSubject(value: unknown): value is SubjectId {
  return SUBJECTS.some((subject) => subject.id === value);
}

// ── Nome ─────────────────────────────────────────────────────────────────────
/** Só letras, espaço, hífen e apóstrofo, em maiúsculas. */
export function maskName(value: string): string {
  return value
    .replace(/[^\p{L}\p{M}\s'’-]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^ /, "")
    .toLocaleUpperCase("pt-BR")
    .slice(0, MAX_NAME_LENGTH);
}

export function isValidName(value: string): boolean {
  const name = value.trim();
  return name.length <= MAX_NAME_LENGTH && /^\p{L}[\p{L}\p{M}\s'’-]+$/u.test(name);
}

const LOWERCASE_PARTICLES = new Set(["da", "das", "de", "do", "dos", "e"]);

/** "MARIA DA SILVA" → "Maria da Silva", para os e-mails não saírem gritando. */
export function toDisplayName(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("pt-BR")
    .split(/\s+/)
    .map((word, i) =>
      i > 0 && LOWERCASE_PARTICLES.has(word)
        ? word
        : word.replace(/(^|['’-])(\p{L})/gu, (_, sep: string, letter: string) => sep + letter.toLocaleUpperCase("pt-BR"))
    )
    .join(" ");
}

// ── E-mail ───────────────────────────────────────────────────────────────────
/** Maiúsculas, sem espaços, acentos ou caracteres que não existem em e-mail. */
export function maskEmail(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[^A-Za-z0-9.!#$%&'*+/=?^_`{|}~@-]/g, "")
    .toUpperCase()
    .slice(0, MAX_EMAIL_LENGTH);
}

const EMAIL_LOCAL = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const EMAIL_DOMAIN = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  if (email.length > MAX_EMAIL_LENGTH) return false;
  const at = email.lastIndexOf("@");
  if (at < 1 || at > 64) return false;
  return EMAIL_LOCAL.test(email.slice(0, at)) && EMAIL_DOMAIN.test(email.slice(at + 1));
}

// ── Telefone ─────────────────────────────────────────────────────────────────
type Country = {
  code: string;
  flag: string;
  /** Cada # é um dígito. */
  mask: string;
  example: string;
  /** Regra sobre os dígitos nacionais, sem código do país. */
  pattern: RegExp;
  /** Países em que se disca um 0 antes do número nacional: removido da máscara. */
  trunkZero?: boolean;
};

const BR_AREA_CODE = "(?:1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])";

/** Telefone é obrigatório, então quem é de outro país precisa conseguir digitar o código. */
export const OTHER_COUNTRY = "+";

export const COUNTRIES: Country[] = [
  { code: "+55", flag: "🇧🇷", mask: "(##) #####-####", example: "(85) 91234-5678", pattern: new RegExp(`^${BR_AREA_CODE}(?:9\\d{8}|[2-5]\\d{7})$`), trunkZero: true },
  { code: "+351", flag: "🇵🇹", mask: "### ### ###", example: "912 345 678", pattern: /^[2-9]\d{8}$/ },
  { code: "+353", flag: "🇮🇪", mask: "## ### ####", example: "85 123 4567", pattern: /^[1-9]\d{7,8}$/, trunkZero: true },
  { code: "+1", flag: "🇺🇸", mask: "(###) ###-####", example: "(212) 555-0123", pattern: /^[2-9]\d{2}[2-9]\d{6}$/ },
  { code: "+34", flag: "🇪🇸", mask: "### ### ###", example: "612 345 678", pattern: /^[6-9]\d{8}$/ },
  { code: "+44", flag: "🇬🇧", mask: "#### ######", example: "7911 123456", pattern: /^[1-9]\d{8,9}$/, trunkZero: true },
  { code: "+49", flag: "🇩🇪", mask: "### ########", example: "151 23456789", pattern: /^[1-9]\d{6,10}$/, trunkZero: true },
  { code: "+33", flag: "🇫🇷", mask: "# ## ## ## ##", example: "6 12 34 56 78", pattern: /^[1-9]\d{8}$/, trunkZero: true },
  { code: "+39", flag: "🇮🇹", mask: "### ########", example: "312 3456789", pattern: /^[03]\d{7,10}$/ },
  { code: "+31", flag: "🇳🇱", mask: "# ########", example: "6 12345678", pattern: /^[1-9]\d{8}$/, trunkZero: true },
  { code: "+91", flag: "🇮🇳", mask: "##### #####", example: "91234 56789", pattern: /^[6-9]\d{9}$/ },
];

const onlyDigits = (value: string) => value.replace(/\D/g, "");
const isRepeatedDigit = (digits: string) => /^(\d)\1+$/.test(digits.slice(2));
const findCountry = (code: string) => COUNTRIES.find((country) => country.code === code);

function applyMask(digits: string, mask: string): string {
  let out = "";
  let i = 0;
  for (const char of mask) {
    if (i >= digits.length) break;
    out += char === "#" ? digits[i++] : char;
  }
  return out;
}

export function formatPhone(value: string, code: string): string {
  let digits = onlyDigits(value);

  const country = findCountry(code);
  if (!country) return digits ? `+${digits.slice(0, 15)}` : "";

  // Autofill e colar costumam trazer o número já com o código do país.
  const dialCode = onlyDigits(code);
  if (value.trim().startsWith("+") && digits.startsWith(dialCode)) digits = digits.slice(dialCode.length);
  if (country.trunkZero) digits = digits.replace(/^0+/, "");

  digits = digits.slice(0, country.mask.split("#").length - 1);

  // Até 2 dígitos sem parênteses: com eles, apagar o DDD ficaria preso no ")".
  if (code === "+55") {
    if (digits.length <= 2) return digits;
    return applyMask(digits, digits.length <= 10 ? "(##) ####-####" : country.mask);
  }
  if (code === "+1" && digits.length <= 3) return digits;
  return applyMask(digits, country.mask);
}

export function isValidPhone(value: string, code: string): boolean {
  const digits = onlyDigits(value);
  if (isRepeatedDigit(digits)) return false;
  if (code === OTHER_COUNTRY) return /^[1-9]\d{7,14}$/.test(digits);
  return findCountry(code)?.pattern.test(digits) ?? false;
}

/** Formato enviado ao servidor: "+55 (85) 98123-4567". */
export function toInternationalPhone(value: string, code: string): string {
  return code === OTHER_COUNTRY ? value : `${code} ${value}`;
}

export function isValidInternationalPhone(value: string): boolean {
  const phone = value.trim();
  if (phone.length > 40 || !/^\+[\d\s()-]+$/.test(phone)) return false;
  const [code, ...rest] = phone.split(" ");
  return rest.length > 0 ? isValidPhone(rest.join(" "), code) : isValidPhone(phone, OTHER_COUNTRY);
}

// ── Mensagem ─────────────────────────────────────────────────────────────────
export function isValidMessage(value: string): boolean {
  const { length } = value.trim();
  return length >= MIN_MESSAGE_LENGTH && length <= MAX_MESSAGE_LENGTH;
}
