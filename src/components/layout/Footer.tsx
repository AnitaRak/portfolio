import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer>
      <p className="container-page pb-8 text-muted">
        {profile.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
