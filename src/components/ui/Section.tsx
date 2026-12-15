import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  number: string;
  tone?: "white" | "soft" | "dark";
  children: ReactNode;
}

const tones = {
  white: { section: "", rule: "border-line", number: "text-accent-deep" },
  soft: { section: "bg-soft", rule: "border-line", number: "text-accent-deep" },
  dark: { section: "bg-ink text-white", rule: "border-white/15", number: "text-accent" },
};

export function Section({ id, title, number, tone = "white", children }: SectionProps) {
  const styles = tones[tone];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <div className="container-page py-16 md:py-24">
        <div className={`mb-10 flex items-end justify-between gap-6 border-b pb-7 md:mb-14 ${styles.rule}`}>
          <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight md:text-[2.6rem] md:leading-tight">
            {title}
          </h2>
          <span aria-hidden="true" className={`shrink-0 font-mono text-sm ${styles.number}`}>
            ( {number} )
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}
