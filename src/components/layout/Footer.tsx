import { Lamba } from "@/components/ui/Lamba";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer>
      <p className="container-page pb-8 text-muted">
        {profile.name}, {new Date().getFullYear()}
      </p>
      <Lamba className="h-4" />
    </footer>
  );
}
