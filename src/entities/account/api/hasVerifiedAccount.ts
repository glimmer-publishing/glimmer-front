import "server-only";
import { selectVerifiedUserByEmail } from "./db/selectVerifiedUserByEmail";

/* Whether a verified account has this email (an empty email has none). */
export const hasVerifiedAccount = async (email: string) =>
  !!email.trim() && !!(await selectVerifiedUserByEmail(email));
