"use client";
import { fetchJson } from "@/shared/api/http/fetchJson";
import type { AccountProfile } from "../../model/types";

/* GET /api/account/profile: the saved details; throws when signed out. */
export const fetchProfile = (signal?: AbortSignal) =>
  fetchJson<AccountProfile>("/api/account/profile", signal);
