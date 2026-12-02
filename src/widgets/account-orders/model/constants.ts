import type { CustomerOrderStatus } from "@/entities/order/model/types";

/* How one status is drawn: its label, text colour and the card's side bar. */
type StatusLook = { label: string; text: string; bar: string };

/**
 * Each customer-facing status as the order card shows it. In-progress
 * statuses use the site's blue, the text one (#2b8bd4) deep enough to read.
 */
export const STATUS_LOOK: Record<CustomerOrderStatus, StatusLook> = {
  accepted: { label: "Прийнято", text: "text-[#2b8bd4]", bar: "bg-main" },
  packing: {
    label: "Готується до відправки",
    text: "text-[#2b8bd4]",
    bar: "bg-main",
  },
  shipped: { label: "Відправлено", text: "text-[#2b8bd4]", bar: "bg-main" },
  returning: { label: "Повернення", text: "text-[#2b8bd4]", bar: "bg-main" },
  received: {
    label: "Отримано",
    text: "text-[#1fae6b]",
    bar: "bg-[#3fcf8e]",
  },
  canceled: {
    label: "Скасовано",
    text: "text-[#e5484d]",
    bar: "bg-[#f26b6e]",
  },
};

/* Statuses before the parcel leaves: the date shown is the expected one. */
export const NOT_SHIPPED_YET: CustomerOrderStatus[] = ["accepted", "packing"];
