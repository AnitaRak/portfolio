const links = [
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="container-page">
      <nav aria-label="Navigation principale">
        <ul className="flex justify-between gap-4 py-5 text-[0.95rem] font-medium sm:justify-end sm:gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a className="inline-block py-1 transition-colors hover:text-accent" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
