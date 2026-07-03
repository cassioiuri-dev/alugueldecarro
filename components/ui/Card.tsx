import { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-ink-2 p-8 transition-colors duration-200 hover:border-gold/40 ${className}`}
    >
      {children}
    </div>
  );
}
