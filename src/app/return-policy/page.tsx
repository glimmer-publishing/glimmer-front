import type { Metadata } from "next";
import ReturnPolicyView from "@/views/return-policy/ui/ReturnPolicyView";

/* The tab title and search snippet. */
export const metadata: Metadata = {
  title: "Повернення і обмін | Glimmer",
  description:
    "Умови повернення та обміну книг в інтернет-магазині Glimmer, зокрема у разі друкарського браку чи помилки комплектації.",
};

/**
 * /return-policy: the return and exchange terms.
 */
export default function ReturnPolicyPage() {
  return <ReturnPolicyView />;
}
