import type { Metadata } from "next";
import TermsView from "@/views/terms/ui/TermsView";

/* The tab title and search snippet. */
export const metadata: Metadata = {
  title: "Угода користувача | Glimmer",
  description:
    "Умови користування сайтом Glimmer та особистим кабінетом: реєстрація, вхід через Google і Facebook, безпека та видалення кабінету.",
};

/**
 * /terms: the terms of use.
 */
export default function TermsPage() {
  return <TermsView />;
}
