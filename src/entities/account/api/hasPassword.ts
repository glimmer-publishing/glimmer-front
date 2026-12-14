import "server-only";
import { selectHasPassword } from "./db/selectHasPassword";

/* Whether the account signs in with a password (not only Google/Facebook). */
export const hasPassword = (userId: string) => selectHasPassword(userId);
