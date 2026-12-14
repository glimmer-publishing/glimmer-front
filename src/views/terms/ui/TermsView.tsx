import Breadcrumbs from "@/shared/ui/breadcrumbs/Breadcrumbs";
import { ROUTES } from "@/shared/config/routes";
import TermsContent from "./TermsContent";

/* The page's breadcrumb trail. */
const CRUMBS = [
  { label: "Головна", href: "/" },
  { label: "Угода користувача", href: ROUTES.terms },
];

/**
 * The Угода користувача page: breadcrumbs and the static text.
 */
export default function TermsView() {
  return (
    <div className="pt-[85px]">
      <Breadcrumbs crumbs={CRUMBS} />
      <TermsContent />
    </div>
  );
}
