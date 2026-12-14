import { NextRequest, NextResponse } from "next/server";
import { getCurrentAccount } from "@/entities/account/api/getCurrentAccount";
import { setUpVerifiedAccount } from "@/features/auth/api/setUpVerifiedAccount";
import { ROUTES } from "@/shared/config/routes";

/**
 * Where the confirmation link lands after Better Auth checked it (its
 * callbackURL). Better Auth has already confirmed the email and signed the
 * customer in, or added `?error=…`. On success the account is set up (its
 * orders pulled once and its details seeded, see setUpVerifiedAccount);
 * either way the customer goes on to /verify-email/confirmed, with the
 * error and the `?next=` of a Google or Facebook sign-up passed along
 * (that page checks `next` before using it).
 */
export async function GET(request: NextRequest) {
  const error = request.nextUrl.searchParams.get("error");
  const next = request.nextUrl.searchParams.get("next");
  const target = new URL(ROUTES.emailConfirmed, request.nextUrl);
  if (next) target.searchParams.set("next", next);

  if (error) {
    target.searchParams.set("error", error);
  } else {
    const account = await getCurrentAccount();
    if (account.state === "signedIn") {
      await setUpVerifiedAccount(account.user);
    }
  }

  const response = NextResponse.redirect(target, 303);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
