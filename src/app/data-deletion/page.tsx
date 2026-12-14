import type { Metadata } from "next";
import DataDeletionView from "@/views/data-deletion/ui/DataDeletionView";

/* The tab title and search snippet. */
export const metadata: Metadata = {
  title: "Видалення даних | Glimmer",
  description:
    "Як видалити кабінет на Glimmer і свої персональні дані, зокрема після входу через Google або Facebook.",
};

/**
 * /data-deletion: how to delete your account and data.
 */
export default function DataDeletionPage() {
  return <DataDeletionView />;
}
