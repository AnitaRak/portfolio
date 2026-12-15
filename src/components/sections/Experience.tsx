import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <Section id="experience" title="Expérience" number="03" tone="soft">
      <ol className="divide-y divide-line">
        {profile.experiences.map(({ period, role, company, contract, location, tasks }) => (
          <li key={company} className="grid gap-4 py-9 first:pt-0 last:pb-0 lg:grid-cols-[1fr_0.8fr_1.8fr] lg:gap-8">
            <div>
              <p className="text-3xl font-extrabold tracking-tight">{period}</p>
              <h3 className="mt-2 font-medium text-ink-soft">{role}</h3>
            </div>
            <div className="lg:pt-1.5">
              <p className="font-bold">{company}</p>
              {contract && <p className="mt-1 text-sm text-ink-soft">{contract}</p>}
              <p className="mt-1 text-sm text-ink-soft">{location}</p>
            </div>
            <ul className="space-y-2.5 leading-relaxed lg:pt-1.5">
              {tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
