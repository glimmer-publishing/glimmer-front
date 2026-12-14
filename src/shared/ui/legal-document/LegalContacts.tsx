import { contactsPhoneRegex } from "@/shared/lib/text/regex";
import {
  EMAIL_CLIENTS,
  LEGAL_ENTITY,
  PHONE,
  TELEGRAM_NAME,
  TELEGRAM_URL,
} from "@/shared/config/constants";
import LegalLink from "./LegalLink";

/**
 * The seller's identity and support contacts, boxed, as the legal pages
 * show them.
 */
export default function LegalContacts() {
  return (
    <div className="flex flex-col gap-1 p-4 rounded-[12px] bg-black/5 text-[14px] lg:text-[15px] leading-[160%]">
      <p className="font-semibold">{LEGAL_ENTITY.fullName}</p>
      <p>Код ЄДРПОУ: {LEGAL_ENTITY.edrpou}</p>
      <p>Адреса: {LEGAL_ENTITY.address}</p>
      <p>
        Email:{" "}
        <LegalLink href={`mailto:${EMAIL_CLIENTS}`}>{EMAIL_CLIENTS}</LegalLink>
      </p>
      <p>
        Телефон:{" "}
        <LegalLink href={`tel:${PHONE}`}>
          {PHONE.replace(contactsPhoneRegex, "+38 ($1) $2 $3 $4")}
        </LegalLink>
      </p>
      <p>
        Telegram: <LegalLink href={TELEGRAM_URL}>{TELEGRAM_NAME}</LegalLink>
      </p>
    </div>
  );
}
