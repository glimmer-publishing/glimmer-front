import "server-only";
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "./betterAuth/auth";

const handlers = toNextJsHandler(auth);

/**
 * Better Auth's endpoints (sign-up, sign-in, verification, reset, session,
 * password change), for app/api/auth/[...all]. Its /delete-user is closed
 * to the browser: deleting an account must also delete its order copies,
 * which only the deleteAccount action does (it calls Better Auth directly).
 */
export const authRouteHandlers = {
  GET: handlers.GET,
  POST: (request: Request) =>
    new URL(request.url).pathname.includes("/delete-user")
      ? new Response("Not Found", { status: 404 })
      : handlers.POST(request),
};
