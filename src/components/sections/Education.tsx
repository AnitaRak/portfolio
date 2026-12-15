import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Education() {
  return (
    <Section id="parcours" title="Parcours">
      <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
        <ol className="space-y-8">
          {profile.degrees.map(({ title, field, school, period }) => (
            <li key={title} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
              <p className="text-muted">{period}</p>
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-1.5">{field}</p>
                <p className="text-muted">{school}</p>
              </div>
            </li>
          ))}
        </ol>
        <div>
          <h3 className="text-xl">Langues</h3>
          <ul className="mt-3 space-y-1.5">
            {profile.languages.map(({ name, level }) => (
              <li key={name}>
                <span className="font-semibold">{name}</span> {level}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
