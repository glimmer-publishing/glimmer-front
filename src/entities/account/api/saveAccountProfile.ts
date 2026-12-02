import "server-only";
import type { ProfileDetails } from "../model/types";
import { upsertProfile } from "./db/upsertProfile";

/**
 * Saves the account's checkout details, replacing what was there. The first
 * name also becomes the account's name, which pre-fills the review form.
 */
export const saveAccountProfile = (userId: string, details: ProfileDetails) =>
  upsertProfile(userId, details);
