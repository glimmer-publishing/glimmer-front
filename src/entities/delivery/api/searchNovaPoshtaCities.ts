"use client";
import { fetchNovaPoshtaCities } from "./http/fetchNovaPoshtaCities";

/* Nova Poshta cities whose name starts with `query`; [] when the lookup fails. */
export const searchNovaPoshtaCities = (query: string, signal?: AbortSignal) =>
  fetchNovaPoshtaCities(query, signal);
