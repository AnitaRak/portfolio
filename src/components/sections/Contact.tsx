import { ContactForm } from "@/components/ui/ContactForm";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { profile } from "@/data/profile";
import { cvPath } from "@/lib/site";

export function Contact() {
  return (
    <Section id="contact" title="Me contacter" number="05">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="text-3xl font-extrabold tracking-tight">
            Travaillons ensemble<span className="text-accent">.</span>
          </h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{profile.availability}</p>
          <p className="mt-7 font-semibold">
            <a className="hover:text-accent-deep" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={profile.linkedin} variant="secondary">
              LinkedIn
            </ButtonLink>
            {cvPath && (
              <ButtonLink href={cvPath} variant="secondary" download="CV-Anita-Rakotoarisoa.pdf">
                Télécharger mon CV
              </ButtonLink>
            )}
          </div>
        </div>
        <ContactForm recipient={profile.email} />
      </div>
    </Section>
  );
}
