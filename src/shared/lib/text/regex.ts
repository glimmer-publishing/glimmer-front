/* A phone number as written on the contacts page. */
export const contactsPhoneRegex =
  /^\+38\s?\(?(\d{3})\)?\s?(\d{3})\s?(\d{2})\s?(\d{2})$/;

/**
 * Names: letters (Latin and Ukrainian), spaces, apostrophes, quotes and
 * hyphens.
 */
export const nameRegex = /^[a-zA-Zа-яА-ЯіІїЇґҐєЄ\s'"-]+$/;

/* An email address, as the forms accept it. */
export const emailRegex =
  /^([a-zA-Z0-9]+)([a-zA-Z0-9?'"`#$%&*+_./|^{}~-]+)?@([a-zA-Z0-9_\-.]+)([.][a-zA-Z]{2,3})$/;

/* The checkout phone as PHONE_FORMAT formats it: +38 (0XX) XXX-XX-XX. */
export const checkoutPhoneRegex = /^\+38 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

/**
 * react-number-format pattern of the checkout phone: each # is one digit,
 * everything else is typed for the customer.
 */
export const PHONE_FORMAT = "+38 (###) ###-##-##";

/**
 * A phone number in any shape KeyCRM stores it (+380671234567, 0671234567,
 * already masked) as PHONE_FORMAT formats it, or "" when it is not a Ukrainian
 * mobile-style number the checkout accepts.
 */
export const toCheckoutPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("380")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits
      : "";
  if (local.length !== 10) return "";
  return `+38 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8)}`;
};
