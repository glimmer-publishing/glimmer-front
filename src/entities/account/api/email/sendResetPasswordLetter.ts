import "server-only";
import { sendActionEmail } from "@/shared/api/email/sendActionEmail";

/* The password reset letter; the link works 1 hour, once. */
export const sendResetPasswordLetter = (to: string, url: string) =>
  sendActionEmail({
    to,
    subject: "Зміна пароля — Glimmer",
    preview: "Посилання для зміни пароля до кабінету Glimmer",
    heading: "Зміна пароля",
    paragraphs: [
      "Ви попросили змінити пароль до кабінету на glimmer.com.ua.",
      "Натисніть кнопку, щоб задати новий пароль.",
    ],
    buttonLabel: "Задати новий пароль",
    url,
    note: "Посилання діє 1 годину і спрацьовує один раз. Якщо ви не просили змінити пароль, просто проігноруйте цей лист.",
  });
