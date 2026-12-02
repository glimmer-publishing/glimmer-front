"use client";

import { ROUTES } from "@/shared/config/routes";
import { useState } from "react";
import Link from "next/link";
import { Form, Formik } from "formik";
import { useSearchParams } from "next/navigation";
import { useSignedInHintStore } from "@/entities/account/model/store";
import FormPasswordInput from "@/shared/ui/form/FormPasswordInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { setNewPassword } from "../api/setNewPassword";
import { authErrorMessage } from "../lib/authErrors";
import { resetPasswordSchema, type ResetPasswordValues } from "../model/schema";
import AuthFormError from "./AuthFormError";

/* An empty form. */
const INITIAL_VALUES: ResetPasswordValues = {
  password: "",
  passwordRepeat: "",
};

/**
 * The new password, set from the link in the reset letter: the link lands
 * here with `?token=…`, or with `?error=INVALID_TOKEN` when it expired or was
 * used. Saving signs out every device, this one included, so the customer
 * then signs in with the new password. Needs a Suspense boundary
 * (useSearchParams on a static page).
 */
export default function AuthResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);
  const [isDone, setIsDone] = useState(false);
  const [isTokenBad, setIsTokenBad] = useState(
    !!searchParams.get("error") || !token
  );

  if (isDone) return <AuthResetPasswordDone />;
  if (isTokenBad || !token) return <AuthResetPasswordInvalid />;

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={resetPasswordSchema}
      onSubmit={async ({ password }, { setStatus }) => {
        setStatus(null);
        const { error } = await setNewPassword(token, password);
        if (error?.code === "INVALID_TOKEN") {
          setIsTokenBad(true);
          return;
        }
        if (error) {
          setStatus(authErrorMessage(error));
          return;
        }
        /* Every session ended, this browser's too. */
        setSignedIn(false);
        setIsDone(true);
      }}
    >
      {({ errors, touched, status, isSubmitting }) => (
        <Form className="flex flex-col gap-5" noValidate>
          <FormPasswordInput
            fieldName="password"
            placeholder="Новий пароль"
            isRequired
            errors={errors}
            touched={touched}
          />
          <FormPasswordInput
            fieldName="passwordRepeat"
            placeholder="Повторіть пароль"
            isRequired
            errors={errors}
            touched={touched}
          />
          <AuthFormError message={status} />
          <MainButton
            type="submit"
            className="h-[45px]"
            disabled={isSubmitting}
            isLoading={isSubmitting}
            loadingText="Збереження..."
          >
            Зберегти пароль
          </MainButton>
        </Form>
      )}
    </Formik>
  );
}

/* The message once the password is saved. */
function AuthResetPasswordDone() {
  return (
    <div className="flex flex-col gap-5 text-center">
      <p className="text-[12px] lg:text-[14px] leading-[140%]">
        Пароль змінено. Увійдіть з новим паролем — на інших пристроях також
        потрібно буде увійти знову.
      </p>
      <Link href={ROUTES.signIn}>
        <MainButton className="h-[45px]">Увійти</MainButton>
      </Link>
    </div>
  );
}

/* A link that expired, was already used, or lost its token. */
function AuthResetPasswordInvalid() {
  return (
    <div className="flex flex-col gap-5 text-center">
      <p className="text-[12px] lg:text-[14px] leading-[140%]">
        Посилання для зміни пароля недійсне: воно діє 1 годину і спрацьовує лише
        один раз. Попросіть нове.
      </p>
      <Link href={ROUTES.forgotPassword}>
        <MainButton className="h-[45px]">Отримати нове посилання</MainButton>
      </Link>
    </div>
  );
}
