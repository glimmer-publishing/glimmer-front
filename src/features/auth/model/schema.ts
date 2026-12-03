import * as yup from "yup";
import {
  FIELD_ERRORS,
  emailField,
  newPasswordField,
  passwordRepeatField,
} from "@/shared/lib/form/fields";

/* Sign-in with email and password. */
export const signInSchema = yup.object({
  email: emailField(),
  password: yup.string().required(FIELD_ERRORS.required),
});

/* Registration: email and a password typed twice. */
export const signUpSchema = yup.object({
  email: emailField(),
  password: newPasswordField(),
  passwordRepeat: passwordRepeatField(),
});

/* The email a reset link is sent to. */
export const forgotPasswordSchema = yup.object({ email: emailField() });

/* The new password set from a reset link. */
export const resetPasswordSchema = yup.object({
  password: newPasswordField(),
  passwordRepeat: passwordRepeatField(),
});

/* The email a Facebook customer gives when Facebook shares none. */
export const facebookEmailSchema = yup.object({ email: emailField() });

export type SignInValues = yup.InferType<typeof signInSchema>;
export type SignUpValues = yup.InferType<typeof signUpSchema>;
export type ForgotPasswordValues = yup.InferType<typeof forgotPasswordSchema>;
export type ResetPasswordValues = yup.InferType<typeof resetPasswordSchema>;
export type FacebookEmailValues = yup.InferType<typeof facebookEmailSchema>;
