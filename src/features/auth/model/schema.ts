import * as yup from "yup";
import { emailRegex } from "@/shared/lib/text/regex";

/* Field error messages shared by several fields. */
const REQUIRED = "Дане поле є обов'язковим до заповнення";
const PASSWORD_LENGTH = "Пароль має містити щонайменше 8 символів";
const PASSWORDS_DIFFER = "Паролі не збігаються";

/* Shortest password accepted; there are no other rules. */
export const MIN_PASSWORD_LENGTH = 8;

/* An email field as every auth form validates it. */
const email = yup
  .string()
  .trim()
  .max(100, "Занадто довге значення")
  .matches(emailRegex, "Введіть валідний email")
  .required(REQUIRED);

/* A new password: only a minimum length. */
const newPassword = yup
  .string()
  .min(MIN_PASSWORD_LENGTH, PASSWORD_LENGTH)
  .max(128, "Занадто довге значення")
  .required(REQUIRED);

/* The repeat of the new password. */
const passwordRepeat = yup
  .string()
  .oneOf([yup.ref("password")], PASSWORDS_DIFFER)
  .required(REQUIRED);

/* Sign-in with email and password. */
export const signInSchema = yup.object({
  email,
  password: yup.string().required(REQUIRED),
});

/* Registration: email and a password typed twice. */
export const signUpSchema = yup.object({
  email,
  password: newPassword,
  passwordRepeat,
});

/* The email a reset link is sent to. */
export const forgotPasswordSchema = yup.object({ email });

/* The new password set from a reset link. */
export const resetPasswordSchema = yup.object({
  password: newPassword,
  passwordRepeat,
});

/* The email a Facebook customer gives when Facebook shares none. */
export const facebookEmailSchema = yup.object({ email });

export type SignInValues = yup.InferType<typeof signInSchema>;
export type SignUpValues = yup.InferType<typeof signUpSchema>;
export type ForgotPasswordValues = yup.InferType<typeof forgotPasswordSchema>;
export type ResetPasswordValues = yup.InferType<typeof resetPasswordSchema>;
export type FacebookEmailValues = yup.InferType<typeof facebookEmailSchema>;
