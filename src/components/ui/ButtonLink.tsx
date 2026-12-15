import type { ComponentPropsWithoutRef } from "react";

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: "primary" | "secondary";
}

const variants = {
  primary: "border-ink bg-ink text-white hover:border-accent hover:bg-accent",
  secondary: "border-ink hover:bg-tint",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-block rounded-lg border px-5 py-3 font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
