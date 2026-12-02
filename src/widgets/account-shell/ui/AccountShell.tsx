"use client";

import { ROUTES } from "@/shared/config/routes";
import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/shared/ui/container/Container";
import PageTitle from "@/shared/ui/titles/PageTitle";

/* The account's sections, in menu order. */
const ACCOUNT_TABS = [
  { label: "Мої замовлення", href: ROUTES.accountOrders },
  { label: "Мої дані", href: ROUTES.accountProfile },
];

type AccountShellProps = {
  /* The section's content. */
  children: ReactNode;
  /* The sign-out button, last in the menu. */
  signOut: ReactNode;
};

/**
 * The frame of every account page: title, the section menu (a sidebar on
 * desktop, tabs on mobile) and, last in it, the sign-out slot.
 */
export default function AccountShell({ children, signOut }: AccountShellProps) {
  const pathname = usePathname();

  return (
    <section className="pt-[85px]">
      <Container className="py-8 lg:py-12">
        <PageTitle className="mb-6 lg:mb-10">Особистий кабінет</PageTitle>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          <nav className="lg:w-[220px] shrink-0">
            <ul className="flex lg:flex-col gap-2 overflow-x-auto">
              {ACCOUNT_TABS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block whitespace-nowrap px-4 py-2.5 rounded-full text-[12px] lg:text-[15px] transition duration-300 ease-in-out ${
                      pathname === href
                        ? "bg-main font-medium"
                        : "xl:hover:bg-main/20 focus-visible:bg-main/20"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>{signOut}</li>
            </ul>
          </nav>
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
