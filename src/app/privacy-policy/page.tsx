import type { Metadata } from "next";
import PrivacyPolicyView from "@/views/privacy-policy/ui/PrivacyPolicyView";

/* The tab title and search snippet. */
export const metadata: Metadata = {
  title: "Політика конфіденційності | Glimmer",
  description:
    "Які персональні дані збирає Glimmer, для чого, кому передає, як довго зберігає і як їх видалити.",
};

/**
 * /privacy-policy: the privacy policy.
 */
export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView />;
}
