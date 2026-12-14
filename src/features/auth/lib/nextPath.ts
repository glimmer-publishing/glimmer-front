import { ROUTES } from "@/shared/config/routes";

/**
 * `path` when it resolves to this site; anything that would leave it
 * ("//host", "/\\host", a tab or newline the URL parser drops, another
 * scheme) is null. Resolved the way the router will resolve it, then
 * compared by origin. Browser only.
 */
export const sameSitePath = (path: string | null) => {
  if (!path || !path.startsWith("/")) return null;

  try {
    const url = new URL(path, window.location.origin);
    return url.origin === window.location.origin
      ? `${url.pathname}${url.search}${url.hash}`
      : null;
  } catch {
    return null;
  }
};

/* The `?next=` of a query string, when it stays on this site. */
export const safeNextPath = (search: string) =>
  sameSitePath(new URLSearchParams(search).get("next"));

/**
 * Where every sign-in goes on to: this page's safe `?next=`, else the
 * orders. One rule, so password, Google and Facebook sign-in and the
 * signed-in redirect never disagree.
 */
export const postSignInPath = () =>
  safeNextPath(window.location.search) ?? ROUTES.accountOrders;
