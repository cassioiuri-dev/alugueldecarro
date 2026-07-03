import { ReactNode } from "react";

/**
 * Below `md`: horizontal snap-scroll carousel (each child ~88% viewport
 * width) so every item stays reachable on phones without shrinking cards
 * into unreadable grid cells. At `md` and up: reverts to a normal grid via
 * `gridClassName`. No content is ever removed, only reflowed.
 */
export function Carousel({
  children,
  gridClassName = "",
}: {
  children: ReactNode;
  gridClassName?: string;
}) {
  return (
    <div
      className={`-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 [&>*]:w-[88%] [&>*]:shrink-0 [&>*]:snap-center sm:[&>*]:w-[60%] md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:[&>*]:w-auto md:[&>*]:shrink ${gridClassName}`}
    >
      {children}
    </div>
  );
}
