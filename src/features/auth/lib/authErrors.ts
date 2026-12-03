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
 * The `next` path to return to after sign-in, when it resolves to this
 * site; anything that would leave it ("//host", "/\\host", a tab or newline
 * the URL parser drops, another scheme) is ignored. Resolved the way the
 * router will resolve it, then compared by origin.
 */
export const safeNextPath = (search: string) => {
  const next = new URLSearchParams(search).get("next");
  if (!next || !next.startsWith("/")) return null;

  try {
    const url = new URL(next, window.location.origin);
    return url.origin === window.location.origin
      ? `${url.pathname}${url.search}${url.hash}`
      : null;
  } catch {
    return null;
  }
};
