import Image from "next/image";

import type { ProjectImage } from "@/types/profile";

interface ProjectFigureProps {
  image: ProjectImage;
  featured?: boolean;
}

export function ProjectFigure({ image, featured = false }: ProjectFigureProps) {
  const { src, alt, caption, credit } = image;

  return (
    <figure className={featured ? "md:col-span-2" : ""}>
      <div
        className={`relative aspect-video overflow-hidden rounded-xl border border-line ${
          featured ? "md:aspect-[5/2]" : ""
        }`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={featured ? "(min-width: 76rem) 66rem, 92vw" : "(min-width: 76rem) 32rem, (min-width: 48rem) 42vw, 85vw"}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-sm text-muted">
        {caption}
        {credit && (
          <>
            {". Photo : "}
            <a className="underline underline-offset-2 hover:text-accent" href={credit.href}>
              {credit.label}
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
