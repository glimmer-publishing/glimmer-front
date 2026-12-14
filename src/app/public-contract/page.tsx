import type { Metadata } from "next";
import PublicContractView from "@/views/public-contract/ui/PublicContractView";

/* The tab title and search snippet. */
export const metadata: Metadata = {
  title: "Публічний договір | Glimmer",
  description:
    "Публічний договір (оферта) інтернет-магазину Glimmer на замовлення, купівлю-продаж і доставку книг.",
};

/**
 * /public-contract: the public offer contract.
 */
export default function PublicContractPage() {
  return <PublicContractView />;
}
