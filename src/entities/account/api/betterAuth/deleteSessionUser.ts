import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";

/**
 * Deletes the request's signed-in account with its sessions, credentials
 * and saved details (they cascade), and clears the session cookie.
 */
export const deleteSessionUser = async () => {
  await auth.api.deleteUser({ body: {}, headers: await headers() });
};
