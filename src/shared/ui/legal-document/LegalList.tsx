import { ReactNode } from "react";

type LegalListProps = {
  /* LegalListItem elements. */
  children: ReactNode;
  /* Numbered (steps) instead of bulleted. */
  isOrdered?: boolean;
};

/**
 * A bulleted or numbered list of a legal page.
 */
export default function LegalList({ children, isOrdered }: LegalListProps) {
  if (isOrdered) {
    return (
      <ol className="flex flex-col gap-1 pl-5 list-decimal">{children}</ol>
    );
  }
  return <ul className="flex flex-col gap-1 pl-5 list-disc">{children}</ul>;
}
