import "server-only";
import { render } from "@react-email/render";
import { publicEnv } from "@/shared/config/env";
import { ActionEmail } from "@/shared/ui/email/ActionEmail";
import { sendEmail } from "./client";

/* A one-button letter to send. */
type ActionEmailMessage = {
  to: string;
  subject: string;
  preview: string;
  heading: string;
  paragraphs: string[];
  buttonLabel: string;
  url: string;
  note?: string;
};

/**
 * Renders and sends a one-button letter (ActionEmail). Throws when Resend
 * refuses, so the caller decides whether that matters.
 */
export const sendActionEmail = async ({
  to,
  subject,
  ...letter
}: ActionEmailMessage) =>
  sendEmail({
    to,
    subject,
    html: await render(<ActionEmail siteUrl={publicEnv.siteUrl} {...letter} />),
  });
