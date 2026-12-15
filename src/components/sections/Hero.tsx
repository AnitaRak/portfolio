import { ButtonLink } from "@/components/ui/ButtonLink";
import { WorkRoute } from "@/components/ui/WorkRoute";
import { profile } from "@/data/profile";
import { cvPath } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="container-page pt-8 pb-12 md:pt-14 md:pb-16">
        <h1 id="hero-title" className="hero-name">
          {profile.name}
        </h1>
        <p className="mt-5 text-xl font-semibold md:text-2xl">
          {profile.title} <span className="block text-accent">{profile.stack}</span>
        </p>
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[3fr_2fr] md:gap-16">
          <p className="text-lg md:text-xl">{profile.pitch}</p>
          <div>
            <p>{profile.availability}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#projets">Voir mes projets</ButtonLink>
              {cvPath && (
                <ButtonLink href={cvPath} variant="secondary" download="CV-Anita-Rakotoarisoa.pdf">
                  Télécharger mon CV
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
      <WorkRoute steps={profile.steps} />
    </section>
  );
}
