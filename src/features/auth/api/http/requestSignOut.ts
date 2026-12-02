"use client";
import { authClient } from "@/shared/api/auth/client";

/* POST /api/auth/sign-out. Answers `{ data, error }`, never throws. */
export const requestSignOut = () => authClient.signOut();
