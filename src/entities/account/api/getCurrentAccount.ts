import "server-only";
import { fetchSession } from "./betterAuth/fetchSession";

/**
 * The visitor's account from the request cookies. Reads headers(), so it
 * makes the calling route dynamic: call it only from /account pages, route
 * handlers and server actions, never from a shared layout or page.
 */
export const getCurrentAccount = () => fetchSession();
