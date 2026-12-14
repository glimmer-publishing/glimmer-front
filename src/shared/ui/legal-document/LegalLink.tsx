import { ReactNode } from "react";
import Link from "next/link";

type LegalLinkProps = {
  /* A site path, or an http, mailto or tel address. */
  href: string;
  /* The link text. */
  children: ReactNode;
};

/**
 * An underlined link inside legal text. Site paths go through next/link;
 * other sites open in a new tab.
 */
export default function LegalLink({ href, children }: LegalLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="underline underline-offset-2">
        {children}
      </Link>
    );
  }
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      className="underline underline-offset-2"
    >
      {children}
    </a>
  );
}
