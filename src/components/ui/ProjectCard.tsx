import { BadgeList } from "@/components/ui/BadgeList";
import { ProjectFigure } from "@/components/ui/ProjectFigure";
import type { Project } from "@/types/profile";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const { name, organization, period, context, tasks, stack, result, link, image } = project;

  return (
    <article
      className={`flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 md:p-8 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-x-12 md:p-10" : ""
      }`}
    >
      <ProjectFigure image={image} featured={featured} />

      <div>
        <h3 className={featured ? "text-3xl md:text-4xl" : "text-2xl"}>{name}</h3>
        <p className="mt-2 text-muted">
          {organization}, {period}
        </p>
        <p className={`mt-4 ${featured ? "text-lg md:text-xl" : ""}`}>{context}</p>
      </div>

      <div>
        <h4 className="font-semibold">Ce que j’ai fait</h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-accent">
          {tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
        {link && (
          <a className="link mt-4 inline-block font-semibold" href={link.href}>
            {link.label}
          </a>
        )}
      </div>

      {result && (
        <div className={`rounded-xl bg-tint p-5 ${featured ? "md:col-span-2 md:p-7" : ""}`}>
          <h4 className="font-semibold text-accent">Résultat</h4>
          <p className={`mt-1 ${featured ? "max-w-[70ch] md:text-xl" : "font-semibold"}`}>{result}</p>
        </div>
      )}

      {stack.length > 0 && (
        <div className={featured ? "md:col-span-2" : "mt-auto"}>
          <BadgeList items={stack} label={`Technologies utilisées pour ${name}`} />
        </div>
      )}
    </article>
  );
}
