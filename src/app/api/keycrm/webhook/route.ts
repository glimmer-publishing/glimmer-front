import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { applyKeyCrmStatusChange } from "@/entities/order/api/applyKeyCrmStatusChange";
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
 * KEYCRM_WEBHOOK_SECRET in an `x-webhook-secret` header. KeyCRM retries a
 * 5xx or a timeout (10 s) three times, never a 4xx: so a bad request is a
 * 4xx, and only a KeyCRM or database failure is a 5xx. Production only.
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
    await applyKeyCrmStatusChange(body);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(`KeyCRM webhook for order ${body.id} failed:`, error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
