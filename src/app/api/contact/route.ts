import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { RATE_LIMITS, checkRateLimit, getClientIp } from "@/lib/security/rate-limit.server";
import { isAllowedOrigin } from "@/lib/security/origin.server";
import { emailDomainAcceptsMail } from "@/lib/contact/email-domain.server";
import {
  SUBJECTS,
  isValidEmail,
  isValidInternationalPhone,
  isValidMessage,
  isValidName,
  isValidSubject,
  toDisplayName,
} from "@/lib/contact/validation";

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const toHtmlLines = (value: string) => escapeHtml(value).replace(/\n/g, "<br />");

function emailWrapper(innerHtml: string, footerText?: string) {
  return `
    <div style="background-color:#f4f2f8;padding:32px 16px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
      <div style="max-width:560px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece9f5;">
        <div style="height:6px;background-color:#a855f7;background-image:linear-gradient(90deg,#8b5cf6,#d946ef);"></div>
        <div style="padding:32px 28px;">
          ${innerHtml}
        </div>
      </div>
      ${footerText ? `<p style="max-width:560px;margin:16px auto 0;text-align:center;font-size:12px;color:#a1a1aa;">${footerText}</p>` : ""}
    </div>
  `;
}

// Top row of the auto-reply: site address (orients the reader) + a "received" status pill.
function emailHeaderRow(statusLabel: string) {
  return `
    <table role="presentation" width="100%" style="border-collapse:collapse;margin:0 0 20px;">
      <tr>
        <td style="font-size:12px;letter-spacing:.04em;color:#a855f7;font-weight:700;vertical-align:middle;"><img src="https://fcopts.com.br/icons/icon-192.png" alt="" width="32" height="32" style="display:inline-block;vertical-align:middle;border:0;margin-right:10px;" />fcopts.com.br</td>
        <td style="text-align:right;vertical-align:middle;"><span style="display:inline-block;background-color:#f3e8ff;color:#a855f7;font-size:11px;font-weight:700;letter-spacing:.02em;padding:5px 12px;border-radius:999px;">&#10003; ${statusLabel}</span></td>
      </tr>
    </table>
  `;
}

export async function POST(request: NextRequest) {
  // Rejeita POST cross-site dirigido por browser (Origin presente e não é o nosso).
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { company, formLoadedAt, lang, subject } = body as Record<string, unknown>;
  const isEnglish = lang === "en";

  // Honeypot field: bots fill hidden fields, humans never see them.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  // Time-trap: bots tend to submit within milliseconds of loading the page.
  const elapsedMs = typeof formLoadedAt === "number" ? Date.now() - formLoadedAt : 0;
  if (elapsedMs < 1500) {
    return NextResponse.json({ ok: true });
  }

  // Mesmas regras do formulário (lib/contact/validation): todos os campos são obrigatórios.
  const rawName = asText(body.name);
  const phone = asText(body.phone);
  const message = asText(body.message);
  // O formulário mostra tudo em maiúsculas; para entregar e ler, volta ao formato usual.
  const email = asText(body.email).toLowerCase();

  const invalidField = !isValidName(rawName)
    ? "name"
    : !isValidEmail(email)
      ? "email"
      : !isValidInternationalPhone(phone)
        ? "phone"
        : !isValidSubject(subject)
          ? "subject"
          : !isValidMessage(message)
            ? "message"
            : null;
  if (invalidField) {
    return NextResponse.json({ error: "Invalid field", field: invalidField }, { status: 400 });
  }

  const name = toDisplayName(rawName);
  const subjectLabel = SUBJECTS.find(({ id }) => id === subject)!.label;

  // Rate-limit durável por IP: o formulário dispara 2 e-mails por envio.
  const ip = getClientIp(request);
  if (!(await checkRateLimit(`contact:${ip}`, RATE_LIMITS.contact))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  if (!(await emailDomainAcceptsMail(email))) {
    return NextResponse.json({ error: "Email domain doesn't accept mail", field: "email" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { error: "Contact form is not configured" },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const internalHtml = emailWrapper(`
      <p style="margin:0 0 18px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#a855f7;font-weight:700;">Novo contato pelo site</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#3f3f46;">
        <tr>
          <td style="padding:6px 0;color:#8b8594;width:90px;vertical-align:top;">Nome</td>
          <td style="padding:6px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#8b8594;vertical-align:top;">E-mail</td>
          <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#a855f7;text-decoration:none;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#8b8594;vertical-align:top;">Telefone</td>
          <td style="padding:6px 0;"><a href="https://wa.me/${phone.replace(/\D/g, "")}" style="color:#a855f7;text-decoration:none;">${escapeHtml(phone)}</a></td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#8b8594;vertical-align:top;">Assunto</td>
          <td style="padding:6px 0;font-weight:700;">${subjectLabel.pt}</td>
        </tr>
      </table>
      <p style="margin:22px 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8b8594;font-weight:700;">Mensagem</p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#18181b;">${toHtmlLines(message)}</p>
      <div style="margin:28px 0 0;">
        <a href="mailto:${escapeHtml(email)}" style="display:inline-block;background-color:#a855f7;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:10px;">Responder para ${escapeHtml(name)}</a>
      </div>
    `);

    const { error } = await resend.emails.send({
      from: "Portfólio Francisco Pontes <contato@fcopts.com.br>",
      to: toEmail,
      replyTo: email,
      subject: `${subjectLabel.pt}: ${name}`,
      html: internalHtml,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
    }

    try {
      const autoReplyHtml = isEnglish
        ? emailWrapper(
            `
              ${emailHeaderRow("Received")}
              <h1 style="margin:0 0 16px;font-size:21px;line-height:1.3;color:#18181b;">I received your message.</h1>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#3f3f46;">Thanks for writing through my portfolio! I'll read it carefully and get back to you soon, at the email you used here.</p>
              <div style="background-color:#faf9fc;border:1px solid #ece9f5;border-radius:12px;padding:16px 18px;margin:0 0 24px;">
                <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#8b8594;font-weight:700;">Your message · ${subjectLabel.en}</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#3f3f46;">${toHtmlLines(message)}</p>
              </div>
              <p style="margin:0 0 4px;font-size:14px;color:#3f3f46;">Other ways to reach me:</p>
              <p style="margin:0 0 20px;font-size:14px;color:#3f3f46;">Email: <a href="mailto:contato@fcopts.com.br" style="color:#a855f7;text-decoration:none;">contato@fcopts.com.br</a><br />WhatsApp: <a href="https://wa.me/5585981888896" style="color:#a855f7;text-decoration:none;">+55 85 98188-8896</a></p>
              <p style="margin:0;padding-top:20px;border-top:1px solid #ece9f5;font-size:14px;color:#3f3f46;">Talk soon,<br /><strong>Francisco Pontes</strong></p>
            `,
            "You're receiving this email because you sent a message on fcopts.com.br"
          )
        : emailWrapper(
            `
              ${emailHeaderRow("Recebido")}
              <h1 style="margin:0 0 16px;font-size:21px;line-height:1.3;color:#18181b;">Recebi sua mensagem.</h1>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#3f3f46;">Obrigado por escrever pelo meu portfólio! Vou ler com atenção e te respondo em breve, no e-mail que você usou aqui.</p>
              <div style="background-color:#faf9fc;border:1px solid #ece9f5;border-radius:12px;padding:16px 18px;margin:0 0 24px;">
                <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#8b8594;font-weight:700;">Sua mensagem · ${subjectLabel.pt}</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#3f3f46;">${toHtmlLines(message)}</p>
              </div>
              <p style="margin:0 0 4px;font-size:14px;color:#3f3f46;">Outras formas de falar comigo:</p>
              <p style="margin:0 0 20px;font-size:14px;color:#3f3f46;">E-mail: <a href="mailto:contato@fcopts.com.br" style="color:#a855f7;text-decoration:none;">contato@fcopts.com.br</a><br />WhatsApp: <a href="https://wa.me/5585981888896" style="color:#a855f7;text-decoration:none;">+55 85 98188-8896</a></p>
              <p style="margin:0;padding-top:20px;border-top:1px solid #ece9f5;font-size:14px;color:#3f3f46;">Até já,<br /><strong>Francisco Pontes</strong></p>
            `,
            "Você recebeu este e-mail porque enviou uma mensagem em fcopts.com.br"
          );

      await resend.emails.send({
        from: "Site Francisco Pontes <contato@fcopts.com.br>",
        to: email,
        subject: isEnglish
          ? `Thanks for reaching out, ${name}!`
          : `Obrigado pelo contato, ${name}!`,
        html: autoReplyHtml,
      });
    } catch (autoReplyError) {
      console.error("Resend auto-reply error:", autoReplyError);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }
}
