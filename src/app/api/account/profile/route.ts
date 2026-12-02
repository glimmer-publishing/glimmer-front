import { NextResponse } from "next/server";
import { getCurrentAccount } from "@/entities/account/api/getCurrentAccount";
import { getAccountProfile } from "@/entities/account/api/getAccountProfile";

/**
 * The signed-in account's saved checkout details, for pre-filling checkout.
 * 401 when nobody is signed in; never cached.
 */
export async function GET() {
  const account = await getCurrentAccount();
  if (account.state !== "signedIn") {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const profile = await getAccountProfile(account.user);
  return NextResponse.json(profile, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
