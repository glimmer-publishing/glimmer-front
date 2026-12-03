import * as yup from "yup";
import {
  checkoutPhoneRegex,
  emailRegex,
  nameRegex,
} from "@/shared/lib/text/regex";

/**
 * The fields more than one form validates (checkout, the saved checkout
 * details, the auth and password forms), so they all accept exactly the
 * same values: saved details always pass checkout, and every email and
 * password rule is the one Better Auth enforces. Where a field is required
 * differs per form, so the delivery fields leave that to the caller.
 */

/* Shortest and longest password accepted; Better Auth is told the same. */
export const PASSWORD_LENGTH = { min: 8, max: 128 } as const;

/* Field error messages shared by the forms. */
export const FIELD_ERRORS = {
  required: "Дане поле є обов'язковим до заповнення",
  nameLength: "Повинно містити від 2 до 30 символів",
  nameChars: "Допустимі літери та дефіс, апостроф, лапки",
  tooLong: "Занадто довге значення",
  phone: "Вкажіть правильний номер телефону",
  phoneZero: "Після +38 має бути цифра 0",
  email: "Введіть валідний email",
  passwordLength: `Пароль має містити щонайменше ${PASSWORD_LENGTH.min} символів`,
  passwordsDiffer: "Паролі не збігаються",
} as const;

/* Whether a non-empty name is 2 to 30 characters. */
const hasNameLength = (value?: string) =>
  !value || (value.length >= 2 && value.length <= 30);

/* A first name or surname. */
export const nameField = ({ required }: { required: boolean }) => {
  const field = yup
    .string()
    .trim()
    .test("name-length", FIELD_ERRORS.nameLength, hasNameLength)
    .matches(nameRegex, {
      message: FIELD_ERRORS.nameChars,
      excludeEmptyString: true,
    });
  return required ? field.required(FIELD_ERRORS.required) : field.default("");
};

/* A phone as PHONE_FORMAT formats it, with 0 after +38. */
export const phoneField = ({ required }: { required: boolean }) => {
  const field = yup
    .string()
    .trim()
    .matches(checkoutPhoneRegex, {
      message: FIELD_ERRORS.phone,
      excludeEmptyString: true,
    })
    .test(
      "sixth-char-zero",
      FIELD_ERRORS.phoneZero,
      (value) => !value || (value.length >= 6 && value[5] === "0")
    );
  return required ? field.required(FIELD_ERRORS.required) : field.default("");
};

/* A required email. */
export const emailField = () =>
  yup
    .string()
    .trim()
    .max(100, FIELD_ERRORS.tooLong)
    .matches(emailRegex, FIELD_ERRORS.email)
    .required(FIELD_ERRORS.required);

/* A new password: only its length is checked. */
export const newPasswordField = () =>
  yup
    .string()
    .min(PASSWORD_LENGTH.min, FIELD_ERRORS.passwordLength)
    .max(PASSWORD_LENGTH.max, FIELD_ERRORS.tooLong)
    .required(FIELD_ERRORS.required);

/* The repeat of a new password, which must sit in a field named `password`. */
export const passwordRepeatField = () =>
  yup
    .string()
    .oneOf([yup.ref("password")], FIELD_ERRORS.passwordsDiffer)
    .required(FIELD_ERRORS.required);

/* A delivery city's name. */
export const cityField = () =>
  yup.string().trim().max(150, FIELD_ERRORS.tooLong);

/* Nova Poshta's Ref of the picked city; empty for Укрпошта or none picked. */
export const cityRefField = () =>
  yup.string().trim().max(64, FIELD_ERRORS.tooLong).default("");

/* A branch or parcel locker number. */
export const branchNumberField = () =>
  yup.string().trim().max(200, FIELD_ERRORS.tooLong);

/* A courier delivery address. */
export const addressField = () =>
  yup.string().trim().max(200, FIELD_ERRORS.tooLong);
