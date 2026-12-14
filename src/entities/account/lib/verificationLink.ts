import { ROUTES } from "@/shared/config/routes";

/**
 * A confirmation letter's link, made to land on ROUTES.verificationLanding
 * like every other letter (account setup, the thank-you page, link errors).
 * A Google or Facebook sign-up's letter carries that sign-in's own
 * callbackURL (its `?next=`, else the orders); it goes on as the landing's
 * `?next=`.
 */
export const toVerificationLandingLink = (link: string) => {
  const url = new URL(link);
  const callbackURL = url.searchParams.get("callbackURL");
  if (!callbackURL || callbackURL.startsWith(ROUTES.verificationLanding)) {
    return link;
  }

  const landing = new URLSearchParams({ next: callbackURL });
  url.searchParams.set(
    "callbackURL",
    `${ROUTES.verificationLanding}?${landing}`
  );
  return url.toString();
};
