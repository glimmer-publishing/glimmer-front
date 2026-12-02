"use client";
import { requestSignOut } from "./http/requestSignOut";

/**
 * Ends the session on the server. Throws when the server refuses, so a
 * shared computer is never left signed in while the page says otherwise.
 */
export const signOut = async () => {
  const { error } = await requestSignOut();
  if (error) throw new Error(`Sign-out failed: ${error.status}`);
};
