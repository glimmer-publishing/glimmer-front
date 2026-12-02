"use client";
import type { NovaPoshtaWarehouse } from "@/shared/api/nova-poshta/types";
import { fetchJson } from "@/shared/api/http/fetchJson";

/**
 * GET /api/nova-poshta/warehouses: every branch and parcel locker of one
 * city, by its Ref. A failed lookup resolves to []; a cancelled one still
 * rejects, so TanStack Query can drop it.
 */
export const fetchNovaPoshtaWarehouses = async (
  cityRef: string,
  signal?: AbortSignal
) => {
  try {
    return await fetchJson<NovaPoshtaWarehouse[]>(
      `/api/nova-poshta/warehouses?${new URLSearchParams({ cityRef })}`,
      signal
    );
  } catch (error) {
    if (signal?.aborted) throw error;
    console.error("Nova Poshta branch lookup failed:", error);
    return [];
  }
};
