import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <Section id="projets" title="Mes projets" number="02" tone="dark">
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {profile.projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} featured={index === 0} />
        ))}
      </div>
    </Section>
  );
}
