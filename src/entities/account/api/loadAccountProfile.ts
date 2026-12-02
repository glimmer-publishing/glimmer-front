"use client";
import { fetchProfile } from "./http/fetchProfile";

/* In the browser: the signed-in account's saved checkout details. */
export const loadAccountProfile = (signal?: AbortSignal) =>
  fetchProfile(signal);
