"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { waLink } from "@/lib/site";

/**
 * Not a real form: nothing is sent to a server. It writes a tidy WhatsApp
 * message from the answers and opens WhatsApp, where the person sends it.
 */
export function BookingForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("data") || "");
    const pretty = date ? new Date(`${date}T12:00:00`).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" }) : "";
    const lines = [
      `Bună! Sunt ${f.get("nume") || "..."} și aș vrea să verific disponibilitatea la Chic Event.`,
      `Eveniment: ${f.get("tip") || "-"}`,
      pretty ? `Data: ${pretty}` : null,
      f.get("invitati") ? `Invitați: aproximativ ${f.get("invitati")}` : null,
      f.get("mesaj") ? `Detalii: ${f.get("mesaj")}` : null,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field = "w-full border-b border-plum/25 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-ink/35 focus:border-mauve";

  return (
    <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
      <label className="block">
        <span className="t-label text-ink/60">Numele tău</span>
        <input name="nume" required autoComplete="name" className={field} placeholder="Ana Popescu" />
      </label>
      <label className="block">
        <span className="t-label text-ink/60">Ce sărbătorești</span>
        <select name="tip" required defaultValue="" className={field}>
          <option value="" disabled>
            Alege evenimentul
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Altceva">Altceva</option>
        </select>
      </label>
      <label className="block">
        <span className="t-label text-ink/60">Data dorită</span>
        <input name="data" type="date" className={field} />
      </label>
      <label className="block">
        <span className="t-label text-ink/60">Număr de invitați</span>
        <input name="invitati" type="number" min={1} inputMode="numeric" className={field} placeholder="ex. 30" />
      </label>
      <label className="block sm:col-span-2">
        <span className="t-label text-ink/60">Câteva detalii (opțional)</span>
        <textarea name="mesaj" rows={3} className={`${field} resize-none`} placeholder="Tema, culorile, ce visezi..." />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" className="btn btn-plum">
          Trimite pe WhatsApp
        </button>
        <p className="t-body text-sm text-ink/60" aria-live="polite">
          {sent ? "Am deschis WhatsApp cu mesajul gata scris. Apasă trimite acolo." : "Se deschide WhatsApp cu mesajul gata scris."}
        </p>
      </div>
    </form>
  );
}
