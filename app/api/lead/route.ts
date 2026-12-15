import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { createLeadChallenge, verifyLeadChallenge } from "@/lib/altcha";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 1;

/** Простое ограничение частоты в памяти процесса: защита от спама формами */
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) return true;

  recent.push(now);
  requestLog.set(ip, recent);

  if (requestLog.size > 5000) requestLog.clear();

  return false;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function asText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

const sourceLabels: Record<string, string> = {
  quiz: "Квиз на главной",
  contacts: "Форма в блоке «Контакты»",
  callback: "Модальное окно «Обратный звонок»",
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_MAIL_TO?.trim();
  const port = Number(process.env.SMTP_PORT || 465);

  if (!host || !user || !pass || !to || Number.isNaN(port)) {
    return null;
  }

  const secure =
    process.env.SMTP_SECURE === "false" ? false : process.env.SMTP_SECURE === "true" || port === 465;

  return {
    host,
    port,
    secure,
    user,
    pass,
    to,
    from: process.env.SMTP_FROM?.trim() || user,
  };
}

export async function GET() {
  return NextResponse.json(await createLeadChallenge(), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Вы отправляете заявку слишком часто. Попробуйте позже или позвоните нам." },
      { status: 429 },
    );
  }

  const payload: Record<string, unknown> | null = await request.json().catch(() => null);
  if (typeof payload?.website_url !== "string") {
    return NextResponse.json(
      { error: "Обновите страницу и попробуйте снова." },
      { status: 400 },
    );
  }

  if (asText(payload.website_url, 100) || asText(payload.company, 100)) {
    console.info("[lead] honeypot, письмо не отправлено");
    return NextResponse.json({ ok: true });
  }

  const smtp = getSmtpConfig();

  if (!smtp) {
    console.error("[lead] Не заданы SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS или LEAD_MAIL_TO");
    return NextResponse.json({ error: "Форма временно недоступна" }, { status: 500 });
  }

  if (payload.consent !== true) {
    return NextResponse.json(
      { error: "Необходимо согласие на обработку персональных данных" },
      { status: 400 },
    );
  }

  const phone = asText(payload.phone, 32);
  const digits = phone.replace(/\D/g, "");

  if (digits.length !== 11) {
    return NextResponse.json({ error: "Некорректный номер телефона" }, { status: 400 });
  }

  if (!(await verifyLeadChallenge(payload.altcha))) {
    return NextResponse.json(
      { error: "Проверка не пройдена. Отправьте форму ещё раз." },
      { status: 400 },
    );
  }

  const name = asText(payload.name, 100);
  const comment = asText(payload.comment, 1000);
  const source = asText(payload.source, 40);
  const sourceLabel = sourceLabels[source] ?? source ?? "Сайт";

  const details =
    payload.details && typeof payload.details === "object"
      ? Object.entries(payload.details as Record<string, unknown>)
          .map(([key, value]) => [asText(key, 60), asText(value, 300)] as const)
          .filter(([key, value]) => key && value)
      : [];

  const receivedAt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  const textLines = [
    `Новая заявка — ${site.name}`,
    "",
    `Телефон: ${phone}`,
  ];

  if (name) textLines.push(`Имя: ${name}`);
  if (comment) textLines.push(`Комментарий: ${comment}`);
  for (const [key, value] of details) {
    textLines.push(`${key}: ${value}`);
  }
  textLines.push("", `Согласие на обработку ПДн: дано (${receivedAt} МСК)`);
  textLines.push(`${sourceLabel} · ${receivedAt} МСК`);

  const htmlRows = [
    `<p><b>Телефон:</b> ${escapeHtml(phone)}</p>`,
  ];
  if (name) htmlRows.push(`<p><b>Имя:</b> ${escapeHtml(name)}</p>`);
  if (comment) htmlRows.push(`<p><b>Комментарий:</b> ${escapeHtml(comment)}</p>`);
  for (const [key, value] of details) {
    htmlRows.push(`<p><b>${escapeHtml(key)}:</b> ${escapeHtml(value)}</p>`);
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    const info = await transporter.sendMail({
      from: `"${site.name}" <${smtp.from}>`,
      to: smtp.to,
      subject: `Заявка с сайта: ${phone}`,
      text: textLines.join("\n"),
      html: `
        <h2>Новая заявка — ${escapeHtml(site.name)}</h2>
        ${htmlRows.join("")}
        <p>Согласие на обработку ПДн: дано (${escapeHtml(receivedAt)} МСК)</p>
        <p><i>${escapeHtml(sourceLabel)} · ${escapeHtml(receivedAt)} МСК</i></p>
      `,
    });
    console.info("[lead] письмо отправлено", { to: smtp.to, id: info.messageId });
  } catch (error) {
    console.error("[lead] Ошибка отправки почты:", error);
    return NextResponse.json({ error: "Не удалось отправить заявку" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
