import "server-only";
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "./betterAuth/auth";

/**
 * Better Auth's endpoints (sign-up, sign-in, verification, reset, session,
 * password change), for app/api/auth/[...all].
 */
export const authRouteHandlers = toNextJsHandler(auth);
