import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function About() {
  return (
    <Section id="apropos" title="À propos" number="01">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-bold">Langues</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {profile.languages.map(({ name, level }) => (
              <li key={name} className="flex justify-between gap-4 py-3">
                <span className="font-semibold">{name}</span>
                <span className="text-ink-soft">{level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dl className="mt-12 grid gap-8 sm:grid-cols-3">
        {profile.stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-[28ch] text-ink-soft">{label}</dt>
            <dd className="text-5xl font-extrabold tracking-tight">
              {value}
              <span aria-hidden="true" className="text-accent">.</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
