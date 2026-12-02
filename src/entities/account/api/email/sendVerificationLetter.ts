import "server-only";
import { sendActionEmail } from "@/shared/api/email/sendActionEmail";

/* The letter that confirms a new account's email; the link works 24 hours. */
export const sendVerificationLetter = (to: string, url: string) =>
  sendActionEmail({
    to,
    subject: "Підтвердіть пошту — Glimmer",
    preview: "Підтвердіть пошту, щоб активувати кабінет Glimmer",
    heading: "Підтвердіть пошту",
    paragraphs: [
      "Ви створили кабінет на glimmer.com.ua. Натисніть кнопку, щоб підтвердити пошту й активувати його.",
      "Після підтвердження в кабінеті з'являться всі ваші замовлення з цією поштою.",
    ],
    buttonLabel: "Підтвердити пошту",
    url,
    note: "Посилання діє 24 години. Якщо ви не реєструвались, просто проігноруйте цей лист.",
  });
