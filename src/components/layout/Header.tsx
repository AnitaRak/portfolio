"use client";

import { useState } from "react";

import { profile } from "@/data/profile";

const links = [
  { href: "#apropos", label: "À propos" },
  { href: "#projets", label: "Projets" },
  { href: "#experience", label: "Expérience" },
  { href: "#formation", label: "Formation & compétences" },
  { href: "#contact", label: "Contact" },
];

export function Header({ cvPath }: { cvPath: string | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="container-page flex h-18 items-center justify-between">
        <a href="#" className="flex items-center gap-3 text-sm font-semibold" onClick={close}>
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white"
          >
            {profile.name[0]}
          </span>
          {profile.name}
        </a>

        <button
          type="button"
          className="rounded-full border border-ink px-4 py-2 text-sm font-semibold lg:hidden"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Fermer" : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label="Navigation principale"
          className={`${
            isOpen ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col gap-1 border-y border-line bg-white px-5 py-4 text-sm font-medium sm:px-8 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:p-0`}
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="py-2.5 text-ink-soft transition-colors hover:text-accent-deep"
              onClick={close}
            >
              {label}
            </a>
          ))}
          {cvPath && (
            <a
              href={cvPath}
              download="CV-Anita-Rakotoarisoa.pdf"
              className="mt-2 rounded-full bg-accent-deep px-5 py-2.5 text-center font-semibold text-white transition-colors hover:bg-ink lg:mt-0"
            >
              Télécharger mon CV
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
