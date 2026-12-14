import type { Metadata } from "next";
import VerifyEmailConfirmedView from "@/views/verify-email/ui/VerifyEmailConfirmedView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Пошту підтверджено | Glimmer",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{
    error?: string | string[];
    next?: string | string[];
  }>;
};

/**
 * /verify-email/confirmed: where the confirmation link lands, with
 * `?error=` when it failed and `?next=` to go on to.
 */
export default async function Page({ searchParams }: PageProps) {
  const { error, next } = await searchParams;
  return (
    <VerifyEmailConfirmedView
      error={typeof error === "string" ? error : null}
      next={typeof next === "string" ? next : null}
    />
  );
}
