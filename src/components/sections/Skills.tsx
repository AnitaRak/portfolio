import { BadgeList } from "@/components/ui/BadgeList";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <Section id="competences" title="Compétences">
      <div className="border-b border-line">
        {profile.skillGroups.map(({ category, skills }) => (
          <div key={category} className="grid gap-3 border-t border-line py-5 md:grid-cols-[14rem_1fr]">
            <h3 className="text-xl">{category}</h3>
            <BadgeList items={skills} label={category} />
          </div>
        ))}
      </div>
    </Section>
  );
}
