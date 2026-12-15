import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import { profile } from "@/data/profile";

export function Training() {
  return (
    <Section id="formation" title="Formation & compétences" number="04">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h3 className="text-xl font-bold">Formation</h3>
          <ol className="mt-6 ml-1.5 border-l border-line">
            {profile.degrees.map(({ title, field, school, period }) => (
              <li key={title} className="relative pb-9 pl-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[6.5px] size-3 rounded-full border-2 border-accent bg-white"
                />
                <p className="font-mono text-sm text-accent-deep">{period}</p>
                <h4 className="mt-1 text-lg font-bold">{title}</h4>
                <p className="mt-1">{field}</p>
                <p className="text-ink-soft">{school}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-xl font-bold">Compétences techniques</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.skills.map(({ name, category, logo }) => (
              <li
                key={name}
                className="flex flex-col items-center rounded-2xl border border-line px-2 py-5 text-center transition-colors hover:border-accent"
              >
                <Image src={logo} alt="" width={36} height={36} className="size-9" />
                <span className="mt-2.5 text-sm font-semibold">{name}</span>
                <span className="mt-0.5 text-xs text-ink-soft">{category}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-xl font-bold">Autres outils et méthodes</h3>
          <TagList items={profile.otherSkills} label="Autres outils et méthodes" />
        </div>
      </div>
    </Section>
  );
}
