import { ReactNode } from "react";
import Link from "next/link";

type AuthTextLinkProps = {
  /* Where it goes. */
  href: string;
  /* The link text. */
  children: ReactNode;
  /* Called on click, before navigating. */
  onClick?: () => void;
};

/**
 * An underlined text link of the sign-in screens.
 */
export default function AuthTextLink({
  href,
  children,
  onClick,
}: AuthTextLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="font-medium underline underline-offset-4 decoration-main xl:hover:text-main focus-visible:text-main transition duration-300 ease-in-out"
    >
      {children}
    </Link>
  );
}
