import Breadcrumbs from "@/shared/ui/breadcrumbs/Breadcrumbs";
import { ROUTES } from "@/shared/config/routes";
import DataDeletionContent from "./DataDeletionContent";

/* The page's breadcrumb trail. */
const CRUMBS = [
  { label: "Головна", href: "/" },
  { label: "Видалення даних", href: ROUTES.dataDeletion },
];

/**
 * The Видалення даних page: breadcrumbs and the instructions.
 */
export default function DataDeletionView() {
  return (
    <div className="pt-[85px]">
      <Breadcrumbs crumbs={CRUMBS} />
      <DataDeletionContent />
    </div>
  );
}
