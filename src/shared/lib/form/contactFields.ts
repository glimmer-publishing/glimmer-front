import * as yup from "yup";
import { checkoutPhoneRegex, nameRegex } from "@/shared/lib/text/regex";

/**
 * The contact fields checkout validates, shared with the saved checkout
 * details, so both accept exactly the same values: a saved name or phone
 * always passes checkout. Required at checkout, optional when saved.
 */

/* Field error messages shared by the forms. */
export const FIELD_ERRORS = {
  required: "Дане поле є обов'язковим до заповнення",
  nameLength: "Повинно містити від 2 до 30 символів",
  nameChars: "Допустимі літери та дефіс, апостроф, лапки",
  tooLong: "Занадто довге значення",
  phone: "Вкажіть правильний номер телефону",
  phoneZero: "Після +38 має бути цифра 0",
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
