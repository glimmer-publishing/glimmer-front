import { ROUTES } from "@/shared/config/routes";
import AuthTextLink from "./AuthTextLink";

type AuthConsentNoteProps = {
  /* What the customer agrees by, e.g. "Реєструючись". */
  leadIn: string;
};

/**
 * The line that links the terms and the privacy policy under a way to sign
 * in or register. Google's and Meta's reviews expect it next to their
 * buttons; one component so the screens never show two different wordings.
 */
export default function AuthConsentNote({ leadIn }: AuthConsentNoteProps) {
  return (
    <p className="text-[11px] lg:text-[12px] leading-[140%] text-placeholder text-center">
      {leadIn}, ви погоджуєтесь з{" "}
      <AuthTextLink href={ROUTES.terms}>угодою користувача</AuthTextLink> та{" "}
      <AuthTextLink href={ROUTES.privacyPolicy}>
        політикою конфіденційності
      </AuthTextLink>
      .
    </p>
  );
}
