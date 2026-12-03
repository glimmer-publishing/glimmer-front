import "server-only";
import { sendActionEmail } from "@/shared/api/email/sendActionEmail";

/**
 * The letter that confirms a new account's email; the link works 24 hours.
 * The account's password was chosen by whoever signed up, so the letter
 * warns, before the button, not to confirm an account one did not create:
 * confirming it would show that person this email's orders.
 */
export const sendVerificationLetter = (to: string, url: string) =>
  sendActionEmail({
    to,
    subject: "Підтвердіть пошту — Glimmer",
    preview: "Підтвердіть пошту, щоб активувати кабінет Glimmer",
    heading: "Підтвердіть пошту",
    paragraphs: [
      "Ви створили кабінет на glimmer.com.ua. Натисніть кнопку, щоб підтвердити пошту й активувати його.",
      "Після підтвердження в кабінеті з'являться всі ваші замовлення з цією поштою.",
      "Якщо кабінет створювали не ви, не натискайте кнопку: пароль до нього задала людина, яка реєструвалась, і після підтвердження вона побачить ваші замовлення. Просто проігноруйте цей лист.",
    ],
    buttonLabel: "Підтвердити пошту",
    url,
    note: "Посилання діє 24 години.",
  });
