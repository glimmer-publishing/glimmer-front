"use client";

import { ROUTES } from "@/shared/config/routes";
import { Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import { signIn } from "../api/signIn";
import { useRedirectSignedIn } from "../hooks/useRedirectSignedIn";
import {
  useAccountFlowStore,
  useSignedInHintStore,
} from "@/entities/account/model/store";
import FormInput from "@/shared/ui/form/FormInput";
import FormPasswordInput from "@/shared/ui/form/FormPasswordInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { authErrorMessage, safeNextPath } from "../lib/authErrors";
import { signInSchema, type SignInValues } from "../model/schema";
import AuthFormError from "./AuthFormError";
import AuthTextLink from "./AuthTextLink";

/* An empty sign-in form. */
const INITIAL_VALUES: SignInValues = { email: "", password: "" };

/**
 * Email and password sign-in. Success returns to the page that sent the
 * visitor here (`?next=`), else to the orders. An unconfirmed account is
 * taken to the "confirm your email" screen, where the letter can be resent.
 * Any other failure is one message, whatever the cause. A visitor already
 * signed in goes on to their orders.
 */
export default function AuthSignInForm() {
  const router = useRouter();
  const setPendingEmail = useAccountFlowStore((state) => state.setPendingEmail);
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);
  useRedirectSignedIn();

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={signInSchema}
      onSubmit={async ({ email, password }, { setStatus }) => {
        setStatus(null);
        const { error } = await signIn(email, password);

        if (error?.code === "EMAIL_NOT_VERIFIED") {
          setPendingEmail(email.trim(), "signIn");
          router.push(ROUTES.verifyEmail);
          return;
        }
        if (error) {
          setStatus(authErrorMessage(error));
          return;
        }

        setSignedIn(true);
        router.push(
          safeNextPath(window.location.search) ?? ROUTES.accountOrders
        );
        router.refresh();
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
          <FormPasswordInput
            fieldName="password"
            placeholder="Пароль"
            errors={errors}
            touched={touched}
          />
          <div className="-mt-1 text-right text-[11px] lg:text-[13px]">
            <AuthTextLink href={ROUTES.forgotPassword}>
              Забули пароль?
            </AuthTextLink>
          </div>
          <AuthFormError message={status} />
          <MainButton
            type="submit"
            className="h-[45px]"
            disabled={isSubmitting}
            isLoading={isSubmitting}
            loadingText="Вхід..."
          >
            Увійти
          </MainButton>
        </Form>
      )}
    </Formik>
  );
}
