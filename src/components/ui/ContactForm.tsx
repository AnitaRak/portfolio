"use client";

import type { FormEvent } from "react";

const fieldStyles = "mt-1.5 w-full rounded-xl border border-[#8a8780] bg-white px-4 py-3 text-base";

/** Prépare le message dans l'application mail du visiteur : aucune donnée n'est envoyée au site. */
export function ContactForm({ recipient }: { recipient: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Message de ${data.get("name")} depuis le portfolio`);
    const body = encodeURIComponent(String(data.get("message")));
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-soft p-6 sm:p-9">
      <label className="block text-sm font-semibold">
        Votre nom
        <input name="name" required autoComplete="name" className={fieldStyles} />
      </label>
      <label className="mt-5 block text-sm font-semibold">
        Votre message
        <textarea name="message" required rows={5} className={fieldStyles} />
      </label>
      <button
        type="submit"
        className="mt-6 cursor-pointer rounded-full bg-accent-deep px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
      >
        Préparer l’email
      </button>
      <p className="mt-4 text-sm text-ink-soft">Votre application mail s’ouvre avec le message déjà rempli.</p>
    </form>
  );
}
