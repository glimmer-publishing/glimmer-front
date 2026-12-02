"use client";

import { useState } from "react";
import { Form, Formik } from "formik";
import FormInput from "@/shared/ui/form/FormInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { sendPasswordResetLink } from "../api/sendPasswordResetLink";
import { authErrorMessage } from "../lib/authErrors";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "../model/schema";
import AuthFormError from "./AuthFormError";

/* An empty form. */
const INITIAL_VALUES: ForgotPasswordValues = { email: "" };

/**
 * Asks for the email a reset link goes to. The answer is the same whether
 * or not the account exists, so the form never reveals who is registered;
 * only "too many attempts" is reported as an error.
 */
export default function AuthForgotPasswordForm() {
  const [isSent, setIsSent] = useState(false);

  if (isSent) return <AuthForgotPasswordSent />;

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={forgotPasswordSchema}
      onSubmit={async ({ email }, { setStatus }) => {
        setStatus(null);
        const { error } = await sendPasswordResetLink(email);
        if (error) {
          setStatus(authErrorMessage(error));
          return;
        }
        setIsSent(true);
      }}
    >
      {({ errors, touched, status, isSubmitting }) => (
        <Form className="flex flex-col gap-5" noValidate>
          <FormInput
            fieldName="email"
            inputType="email"
            placeholder="Електронна пошта"
            errors={errors}
            touched={touched}
          />
          <AuthFormError message={status} />
          <MainButton
            type="submit"
            className="h-[45px]"
            disabled={isSubmitting}
            isLoading={isSubmitting}
            loadingText="Надсилання..."
          >
            Надіслати посилання
          </MainButton>
        </Form>
      )}
    </Formik>
  );
}

/* What the form says once submitted. */
function AuthForgotPasswordSent() {
  return (
    <p className="text-[12px] lg:text-[14px] leading-[140%] text-center">
      Якщо кабінет з цією поштою існує, ми надіслали лист із посиланням для
      зміни пароля. Посилання діє 1 годину. Не бачите листа? Перевірте папку
      «Спам».
    </p>
  );
}
