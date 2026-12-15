"use client";

import { useState } from "react";
import { Form, Formik } from "formik";
import FormInput from "@/shared/ui/form/FormInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { useResendVerification } from "../hooks/useResendVerification";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "../model/schema";
import AuthFormError from "./AuthFormError";

/* An empty form. */
const INITIAL_VALUES: ForgotPasswordValues = { email: "" };

type AuthResendFormProps = {
  /* A line above the field, such as why a new letter is needed. */
  intro?: string;
  /* A smaller grey line under it, such as how long the link lasts. */
  note?: string;
};

/**
 * Asks for the email and sends a new confirmation letter to it: for a link
 * that expired, or the verify screen opened without a known address.
 */
export default function AuthResendForm({
  intro = "Вкажіть пошту, з якою реєструвалися, і ми надішлемо лист для підтвердження ще раз.",
  note,
}: AuthResendFormProps) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { resend, secondsLeft, isSending, error } =
    useResendVerification(false);

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={forgotPasswordSchema}
      onSubmit={async ({ email }) => {
        if (await resend(email)) setSentTo(email.trim());
      }}
    >
      {({ errors, touched }) => (
        <Form className="flex flex-col gap-5 text-center" noValidate>
          <p className="text-[12px] lg:text-[14px] leading-[140%]">
            {sentTo
              ? `Якщо для ${sentTo} є непідтверджений кабінет, ми надіслали на неї новий лист. Посилання діє 24 години.`
              : intro}
          </p>
          {!sentTo && !!note && (
            <p className="-mt-2 text-[11px] lg:text-[12px] leading-[140%] text-placeholder">
              {note}
            </p>
          )}
          <FormInput
            fieldName="email"
            inputType="email"
            placeholder="Електронна пошта"
            errors={errors}
            touched={touched}
          />
          <AuthFormError message={error} />
          <MainButton
            type="submit"
            className="h-[45px]"
            disabled={secondsLeft > 0 || isSending}
            isLoading={isSending}
            loadingText="Надсилання..."
          >
            {secondsLeft > 0
              ? `Надіслати ще раз через ${secondsLeft} с`
              : "Надіслати лист"}
          </MainButton>
        </Form>
      )}
    </Formik>
  );
}
