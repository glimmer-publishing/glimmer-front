"use client";
import { fetchNovaPoshtaWarehouses } from "./http/fetchNovaPoshtaWarehouses";

/* Every branch and parcel locker of one city; [] when the lookup fails. */
export const getNovaPoshtaWarehouses = (
  cityRef: string,
  signal?: AbortSignal
) => fetchNovaPoshtaWarehouses(cityRef, signal);
