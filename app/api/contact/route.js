import { NextResponse } from "next/server";

const WINDOW_MS = 5 * 60_000;
const MAX_HITS = 10;
const hits = new Map();

function overLimit(ip) {
  const now = Date.now();
  if (hits.size > 2000) {
    for (const [key, entry] of hits) {
      if (now - entry.start > WINDOW_MS) hits.delete(key);
    }
  }
  let entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    entry = { start: now, count: 0 };
    hits.set(ip, entry);
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

const clean = (str, max = 500) =>
  String(str || "")
    .trim()
    .replace(/\r/g, "")
    .slice(0, max);

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (overLimit(ip)) {
    return NextResponse.json(
      { error: "Terlalu banyak kiriman dalam waktu singkat. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": "300" } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Format payload tidak valid." }, { status: 400 });
  }

  // Silent honeypot for automated bots (non-autofill field name)
  if (body?._hp_token) {
    return NextResponse.json({ ok: true, delivered: "filtered" });
  }

  const name = clean(body?.name, 80);
  const contact = clean(body?.contact, 120);
  const scope = clean(body?.scope, 80) || "General Collaboration";
  const timeline = clean(body?.timeline, 60) || "Flexible";
  const message = clean(body?.message, 1500);

  if (name.length < 2 || contact.length < 3 || message.length < 10) {
    return NextResponse.json(
      { error: "Mohon isi nama, kontak (Telegram/Email), dan deskripsi singkat minimal 10 karakter." },
      { status: 400 }
    );
  }

  const summary = [
    `[0xbagas.web.id] Project Brief`,
    `Nama: ${name}`,
    `Kontak: ${contact}`,
    `Fokus: ${scope}`,
    `Timeline: ${timeline}`,
    `Detail:\n${message}`,
  ].join("\n");

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (botToken && chatId) {
    try {
      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: summary,
          disable_web_page_preview: true,
        }),
      });
      if (tgRes.ok) {
        return NextResponse.json({ ok: true, delivered: "telegram", summary });
      }
    } catch {
      // Fall through cleanly to client-side direct handoff
    }
  }

  return NextResponse.json({ ok: true, delivered: "handoff", summary });
}
