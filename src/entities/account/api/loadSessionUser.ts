"use client";
import { fetchSessionUser } from "./http/fetchSessionUser";

/**
 * In the browser: the signed-in, verified account, or null. Throws on a
 * network or server error, so a failed check never signs anyone out by
 * itself.
 */
export const loadSessionUser = () => fetchSessionUser();
