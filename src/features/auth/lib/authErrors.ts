import { FIELD_ERRORS } from "@/shared/lib/form/fields";

/* What Better Auth's client returns as `error`. */
export type AuthClientError = {
  code?: string;
  message?: string;
  status: number;
};

/**
 * A Better Auth error as the customer reads it. Sign-in failures are one
 * message whatever the cause, so the form never reveals who is registered.
 */
export const authErrorMessage = (error: AuthClientError) => {
  if (error.status === 429) {
    return "Забагато спроб. Зачекайте кілька хвилин і спробуйте знову.";
  }
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "Невірна пошта або пароль.";
    case "INVALID_PASSWORD":
      return "Невірний пароль.";
    case "INVALID_TOKEN":
    case "TOKEN_EXPIRED":
      return "Посилання недійсне або застаріло.";
    case "PASSWORD_TOO_SHORT":
      return `${FIELD_ERRORS.passwordLength}.`;
    case "PASSWORD_TOO_LONG":
      return "Пароль задовгий.";
    default:
      return "Щось пішло не так. Спробуйте ще раз трохи згодом.";
  }
};

/**
 * Why "Continue with Google / Facebook" came back without signing in (the
 * `?error=` Better Auth adds), as the customer reads it. Nothing when they
 * cancelled at the provider themselves.
 */
export const socialSignInErrorMessage = (code: string) => {
  switch (code) {
    case "access_denied":
      return null;
    case "email_not_verified":
      return "Підтвердіть пошту: ми надіслали лист на адресу з вашого профілю. Кабінет відкриється після переходу за посиланням з листа.";
    case "email_not_found":
      return "Профіль не передав нам електронну пошту, а без неї ми не зможемо показати ваші замовлення. Зареєструйтесь через пошту.";
    case "account_not_linked":
      return "Кабінет із цією поштою вже є. Увійдіть так, як реєструвалися: паролем або через Google.";
    default:
      return "Не вдалося увійти. Спробуйте ще раз або скористайтеся поштою.";
  }
};
