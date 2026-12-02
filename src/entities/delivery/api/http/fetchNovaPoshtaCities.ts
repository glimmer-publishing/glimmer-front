"use client";
import type { NovaPoshtaCity } from "@/shared/api/nova-poshta/types";
import { fetchJson } from "@/shared/api/http/fetchJson";

/**
 * GET /api/nova-poshta/cities: cities whose name starts with `query`,
 * looked up through our route so the API key stays on the server. A failed
 * lookup resolves to [] (the customer sees "nothing found"); a cancelled
 * one still rejects, so TanStack Query can drop it.
 */
export const fetchNovaPoshtaCities = async (
  query: string,
  signal?: AbortSignal
) => {
  try {
    return await fetchJson<NovaPoshtaCity[]>(
      `/api/nova-poshta/cities?${new URLSearchParams({ q: query })}`,
      signal
    );
  } catch (error) {
    if (signal?.aborted) throw error;
    console.error("Nova Poshta city lookup failed:", error);
    return [];
  }
};
