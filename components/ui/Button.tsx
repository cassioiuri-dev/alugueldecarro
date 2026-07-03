import { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { AppPathnames } from "@/i18n/routing";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-gold/60 text-cream hover:border-gold hover:bg-gold/10",
  ghost: "text-cream/90 hover:text-gold",
};

type Variant = keyof typeof variants;

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

type LinkHref = AppPathnames | `#${string}` | `https://${string}`;

export function LinkButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: LinkHref;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  if (href.startsWith("https://")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href as AppPathnames} className={classes}>
      {children}
    </Link>
  );
}
