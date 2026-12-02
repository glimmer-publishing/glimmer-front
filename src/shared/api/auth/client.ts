"use client";
import { createAuthClient } from "better-auth/react";

/**
 * Better Auth's browser client, calling /api/auth on this origin. Every
 * method answers `{ data, error }` rather than throwing on an auth error.
 */
export const authClient = createAuthClient();
