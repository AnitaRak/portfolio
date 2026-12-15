import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ink text-sm text-white/70">
      <div className="container-page flex flex-col gap-2 py-8 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Next.js, TypeScript et Tailwind CSS</p>
      </div>
    </footer>
  );
}
