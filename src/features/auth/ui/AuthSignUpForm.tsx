"use client";

import { ROUTES } from "@/shared/config/routes";
import { useEffect } from "react";
import { Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import {
  rehydrateAccountStores,
  useAccountFlowStore,
} from "@/entities/account/model/store";
import FormInput from "@/shared/ui/form/FormInput";
import FormPasswordInput from "@/shared/ui/form/FormPasswordInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { signUp } from "../api/signUp";
import { useRedirectSignedIn } from "../hooks/useRedirectSignedIn";
import { authErrorMessage } from "../lib/authErrors";
import { signUpSchema, type SignUpValues } from "../model/schema";
import { PASSWORD_LENGTH } from "@/shared/lib/form/fields";
import AuthFormError from "./AuthFormError";
import AuthConsentNote from "./AuthConsentNote";

/**
 * Registration with email and password, then the "confirm your email"
 * screen. The form always starts empty. An email that already has an
 * account gets the same screen, so the form never reveals who is
 * registered. A visitor already signed in goes on to their orders.
 */
export default function AuthSignUpForm() {
  const router = useRouter();
  const setPendingEmail = useAccountFlowStore(
    (state) => state.setPendingEmail
  );
  useRedirectSignedIn();

  useEffect(rehydrateAccountStores, []);

  const initialValues: SignUpValues = {
    email: "",
    password: "",
    passwordRepeat: "",
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={signUpSchema}
      onSubmit={async ({ email, password }, { setStatus }) => {
        setStatus(null);
        const { error } = await signUp(email, password);
        if (error) {
          setStatus(authErrorMessage(error));
          return;
        }

        setPendingEmail(email.trim(), "signUp");
        router.push(ROUTES.verifyEmail);
      }}
    >
      {({ errors, touched, status, isSubmitting }) => (
        <Form className="flex flex-col gap-5" noValidate>
          <FormInput
            fieldName="email"
            inputType="email"
            placeholder="Електронна пошта"
            isRequired
            errors={errors}
            touched={touched}
          />
          <FormPasswordInput
            fieldName="password"
            placeholder="Пароль"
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
          <p className="-mt-2 text-[11px] lg:text-[12px] text-placeholder">
            {`Щонайменше ${PASSWORD_LENGTH.min} символів.`}
          </p>
          <AuthFormError message={status} />
          <MainButton
            type="submit"
            className="h-[45px]"
            disabled={isSubmitting}
            isLoading={isSubmitting}
            loadingText="Реєстрація..."
          >
            Зареєструватися
          </MainButton>
          <AuthConsentNote leadIn="Реєструючись" />
        </Form>
      )}
    </Formik>
  );
}
