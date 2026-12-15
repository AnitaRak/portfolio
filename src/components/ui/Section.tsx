import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-page py-14 md:py-20">
      <h2 id={`${id}-title`} className="mb-8 text-4xl md:mb-12 md:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
