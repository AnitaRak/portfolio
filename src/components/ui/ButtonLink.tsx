import type { ComponentPropsWithoutRef } from "react";

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: "primary" | "secondary" | "accent";
}

const variants = {
  primary: "border-ink bg-ink text-white hover:border-accent-deep hover:bg-accent-deep",
  secondary: "border-ink hover:bg-ink hover:text-white",
  accent: "border-accent-deep bg-accent-deep text-white hover:border-ink hover:bg-ink",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-block rounded-full border px-7 py-3.5 text-sm font-semibold transition-colors duration-300 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
