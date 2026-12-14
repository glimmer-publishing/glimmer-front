import { ReactNode } from "react";

type LegalTextProps = {
  /* The paragraph, with any LegalLink inside. */
  children: ReactNode;
};

/**
 * A paragraph of a legal page.
 */
export default function LegalText({ children }: LegalTextProps) {
  return (
    <p className="text-[14px] lg:text-[15px] leading-[160%]">{children}</p>
  );
}
