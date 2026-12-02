"use client";

import { ROUTES } from "@/shared/config/routes";
import { Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import { useAccountFlowStore } from "@/entities/account/model/store";
import FormInput from "@/shared/ui/form/FormInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { facebookEmailSchema, type FacebookEmailValues } from "../model/schema";

/* An empty form. */
const INITIAL_VALUES: FacebookEmailValues = { email: "" };

/**
 * The email of a Facebook sign-in, confirmed by our own letter. Orders are
 * linked by this email, and an existing account with it is merged after the
 * confirmation. Not reachable while SOCIAL_SIGN_IN_ENABLED is off; the
 * Facebook flow itself is still to be built when the provider is set up.
 */
export default function AuthFacebookEmailForm() {
  const router = useRouter();
  const setPendingEmail = useAccountFlowStore((state) => state.setPendingEmail);

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={facebookEmailSchema}
      onSubmit={({ email }) => {
        setPendingEmail(email, "signUp");
        router.push(ROUTES.verifyEmail);
      }}
    >
      {({ errors, touched }) => (
        <Form className="flex flex-col gap-5">
          <FormInput
            fieldName="email"
            inputType="email"
            placeholder="Електронна пошта"
            isRequired
            errors={errors}
            touched={touched}
          />
          <MainButton type="submit" className="h-[45px]">
            Надіслати лист
          </MainButton>
        </Form>
      )}
    </Formik>
  );
}
