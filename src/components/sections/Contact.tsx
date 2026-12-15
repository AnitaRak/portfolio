import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[55ch] text-lg md:text-xl">{profile.availability}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {profile.email && <ButtonLink href={`mailto:${profile.email}`}>{profile.email}</ButtonLink>}
        <ButtonLink href={profile.linkedin} variant="secondary">
          LinkedIn
        </ButtonLink>
      </div>
    </Section>
  );
}
