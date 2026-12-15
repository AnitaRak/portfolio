import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <Section id="projets" title="Projets">
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {profile.projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} featured={index === 0} />
        ))}
      </div>
    </Section>
  );
}
