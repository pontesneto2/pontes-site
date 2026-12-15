import { resolve4, resolveMx } from "node:dns/promises";

const TIMEOUT_MS = 2500;
const NO_RECORD = new Set(["ENOTFOUND", "ENODATA"]);

const isMissing = (err: unknown) => NO_RECORD.has((err as NodeJS.ErrnoException)?.code ?? "");

async function lookup(domain: string): Promise<boolean> {
  try {
    const records = await resolveMx(domain);
    // "Null MX" (RFC 7505): o domínio existe, mas declara que não recebe e-mail.
    return records.some((record) => record.exchange !== "" && record.exchange !== ".");
  } catch (err) {
    if (!isMissing(err)) return true;
  }
  // Sem MX, a entrega cai no registro A do domínio (RFC 5321).
  try {
    return (await resolve4(domain)).length > 0;
  } catch (err) {
    return !isMissing(err);
  }
}

/**
 * false só quando o DNS afirma que o domínio não recebe e-mail (ex.: "GMAIL.CON").
 * Timeout ou falha do DNS deixam passar: infra fora não pode derrubar o contato.
 */
export async function emailDomainAcceptsMail(email: string): Promise<boolean> {
  const domain = email.slice(email.lastIndexOf("@") + 1);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<boolean>((resolve) => {
    timer = setTimeout(() => resolve(true), TIMEOUT_MS);
  });
  try {
    return await Promise.race([lookup(domain), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
