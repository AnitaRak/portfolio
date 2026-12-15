import Image from "next/image";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { profile } from "@/data/profile";
import { cvPath } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page grid lg:grid-cols-[1.15fr_1fr] lg:gap-12">
      <div className="flex flex-col justify-center py-12 lg:py-20">
        <h1
          id="hero-title"
          className="rise text-[2.6rem] leading-[1.08] font-extrabold tracking-tight sm:text-6xl lg:text-[4rem]"
        >
          Je suis Anita{" "}
          <span className="mt-2 mb-1 block w-fit bg-accent px-3 py-1 text-white">Développeuse</span> Full-Stack
        </h1>
        <p className="rise mt-5 font-semibold [animation-delay:0.1s]">{profile.stack}</p>
        <p className="rise mt-5 max-w-lg leading-relaxed text-ink-soft [animation-delay:0.15s] sm:text-lg">
          {profile.pitch}
        </p>
        <div className="rise mt-8 flex flex-wrap gap-4 [animation-delay:0.25s]">
          <ButtonLink href="#projets">Voir mes projets</ButtonLink>
          {cvPath ? (
            <ButtonLink href={cvPath} variant="secondary" download="CV-Anita-Rakotoarisoa.pdf">
              Télécharger mon CV
            </ButtonLink>
          ) : (
            <ButtonLink href="#contact" variant="secondary">
              Me contacter
            </ButtonLink>
          )}
        </div>
        <p className="rise mt-8 max-w-lg text-sm leading-relaxed font-medium text-ink-soft [animation-delay:0.35s]">
          {profile.availability}
        </p>
      </div>

      <div className="rise relative aspect-[924/1109] overflow-hidden rounded-3xl bg-soft [animation-delay:0.2s] lg:aspect-auto lg:min-h-[42rem] lg:rounded-t-none">
        <Image
          src={profile.portrait}
          alt={`Portrait de ${profile.name}`}
          fill
          preload
          sizes="(min-width: 72rem) 31rem, (min-width: 64rem) 45vw, 92vw"
          className="object-contain object-bottom mix-blend-multiply"
        />
      </div>
    </section>
  );
}
