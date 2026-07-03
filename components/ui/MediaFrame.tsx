import Image from "next/image";

export function MediaFrame({
  src,
  alt,
  aspectClassName = "aspect-[4/3]",
  priority = false,
  sizes = "100vw",
  className = "",
}: {
  src: string | null;
  alt: string;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-ink-2 ${aspectClassName} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 20%, rgba(201,166,96,0.25), transparent 45%), radial-gradient(circle at 80% 85%, rgba(201,166,96,0.16), transparent 50%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="15%"
              height="15%"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gold/35"
              aria-hidden="true"
            >
              <path
                d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11m-14 0h14m-14 0a2 2 0 0 0-2 2v3a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-3a2 2 0 0 0-2-2M7.5 15h.01M16.5 15h.01"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="absolute inset-0 rounded-2xl border border-gold/10" />
        </div>
      )}
    </div>
  );
}
