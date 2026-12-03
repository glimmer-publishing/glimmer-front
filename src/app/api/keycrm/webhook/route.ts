import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { hasVerifiedAccount } from "@/entities/account/api/hasVerifiedAccount";
import { applyKeyCrmStatusChange } from "@/entities/order/api/applyKeyCrmStatusChange";
import { mirrorKeyCrmOrderById } from "@/entities/order/api/mirrorKeyCrmOrderById";
import { parseKeyCrmWebhook } from "@/entities/order/lib/parseKeyCrmWebhook";
import { isProduction } from "@/shared/config/env";
import { serverEnv } from "@/shared/config/serverEnv";

/* Whether two secrets are equal, in constant time. */
const secretsMatch = (given: string | null, expected: string) => {
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

/**
 * KeyCRM's "Відправити HTTP запит" automation on the order status-change
 * trigger, POST with the custom body documented on KeyCrmStatusWebhook.
 * KeyCRM does not sign requests, so the automation sends
 * KEYCRM_WEBHOOK_SECRET in an `x-webhook-secret` header.
 *
 * The status, ТТН, date and email go onto our row without calling KeyCRM.
 * An order we have no row for is read from KeyCRM only when its buyer has
 * a verified account: anyone else's history arrives when they verify, so a
 * manager's bulk change on old orders costs no KeyCRM calls. KeyCRM retries
 * a 5xx or a timeout (10 s) three times, never a 4xx: a bad request is a
 * 4xx, a database failure is a 5xx, and KeyCRM refusing the read (429, 404)
 * is answered 200, since a retry would only add load. Production only.
 */
export async function POST(request: NextRequest) {
  if (!isProduction) return NextResponse.json({ ok: true, ignored: true });

  const expected = serverEnv.keycrmWebhookSecret as string;

  if (!secretsMatch(request.headers.get("x-webhook-secret"), expected)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const body = parseKeyCrmWebhook(await request.text());
  if (!body) return new NextResponse("Unexpected body", { status: 400 });

  try {
    const outcome = await applyKeyCrmStatusChange(body);
    if (outcome === "missing" && (await hasVerifiedAccount(body.buyer_email))) {
      await mirrorKeyCrmOrderById(body.id);
    }
    return NextResponse.json({ ok: true, outcome });
  } catch (error) {
    const status = (error as { status?: number }).status;
    if (status === 429 || status === 404) {
      console.warn(`KeyCRM webhook for order ${body.id}: read refused`, error);
      return NextResponse.json({ ok: true, skipped: status });
    }
    console.error(`KeyCRM webhook for order ${body.id} failed:`, error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
