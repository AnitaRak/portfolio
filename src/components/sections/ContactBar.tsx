import { profile } from "@/data/profile";

export function ContactBar() {
  return (
    <aside aria-label="Coordonnées" className="mt-8 border-y border-line lg:mt-0">
      <ul className="container-page flex flex-col gap-3 py-6 text-sm font-medium md:flex-row md:gap-10">
        <li>
          <a className="hover:text-accent-deep" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </li>
        <li>{profile.location}</li>
        <li className="md:ml-auto">
          <a className="underline underline-offset-4 hover:text-accent-deep" href={profile.linkedin}>
            LinkedIn
          </a>
        </li>
      </ul>
    </aside>
  );
}
