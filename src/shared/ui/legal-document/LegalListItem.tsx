import { ReactNode } from "react";

type LegalListItemProps = {
  /* The item, with any LegalLink inside. */
  children: ReactNode;
};

/**
 * One item of a LegalList.
 */
export default function LegalListItem({ children }: LegalListItemProps) {
  return (
    <li className="text-[14px] lg:text-[15px] leading-[160%]">{children}</li>
  );
}
