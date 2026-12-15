import Image from "next/image";

import { TagList } from "@/components/ui/TagList";
import type { Project } from "@/types/profile";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const { name, organization, period, context, tasks, stack, result, award, link, image } = project;

  // Sans image, la carte prend toute la largeur pour ne pas laisser de vide dans la grille.
  const isWide = featured || !image;

  return (
    <article className={isWide ? "md:col-span-2" : ""}>
      {image && (
        <figure>
          <div className={`relative aspect-video overflow-hidden rounded-2xl ${featured ? "md:aspect-5/2" : ""}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={featured ? "(min-width: 72rem) 68rem, 92vw" : "(min-width: 72rem) 33rem, (min-width: 48rem) 45vw, 92vw"}
              className="object-cover"
            />
            {award && (
              <p className="absolute top-4 left-4 rounded-full bg-accent-deep px-4 py-1.5 text-sm font-semibold text-white">
                {award}
              </p>
            )}
          </div>
          <figcaption className="mt-2.5 text-xs text-white/60">
            {image.caption}
            {image.credit && (
              <>
                {". Photo : "}
                <a className="underline underline-offset-2 hover:text-white" href={image.credit.href}>
                  {image.credit.label}
                </a>
              </>
            )}
          </figcaption>
        </figure>
      )}

      <div className={`grid gap-6 ${image ? "mt-6" : "border-t border-white/15 pt-8"} ${isWide ? "md:grid-cols-2 md:gap-x-12" : ""}`}>
        <div>
          <h3 className={`font-bold tracking-tight ${featured ? "text-3xl" : "text-2xl"}`}>{name}</h3>
          <p className="mt-1.5 text-sm text-white/60">
            {organization}, {period}
          </p>
          <p className="mt-4 leading-relaxed text-white/85">{context}</p>
          {featured && result && <ProjectResult text={result} />}
        </div>

        <div>
          <h4 className="font-semibold">Ce que j’ai fait</h4>
          <ul className="mt-2.5 list-disc space-y-2 pl-5 leading-relaxed text-white/85 marker:text-accent">
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
          {!featured && result && <ProjectResult text={result} />}
          {link && (
            <a
              className="mt-4 inline-block font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              href={link.href}
            >
              {link.label}
            </a>
          )}
        </div>

        {stack.length > 0 && (
          <div className={isWide ? "md:col-span-2" : ""}>
            <TagList items={stack} label={`Technologies utilisées pour ${name}`} inverted />
          </div>
        )}
      </div>
    </article>
  );
}

function ProjectResult({ text }: { text: string }) {
  return (
    <div className="mt-6 rounded-2xl bg-accent-deep p-6">
      <h4 className="font-bold">Résultat</h4>
      <p className="mt-1.5 leading-relaxed">{text}</p>
    </div>
  );
}
