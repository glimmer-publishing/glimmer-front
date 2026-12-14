"use client";

import { useState } from "react";
import { Form, Formik } from "formik";
import { changePassword } from "../api/changePassword";
import FormPasswordInput from "@/shared/ui/form/FormPasswordInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import {
  changePasswordSchema,
  type ChangePasswordValues,
} from "../model/schema";
import AccountSettingsSaved from "./AccountSettingsSaved";
import AccountSettingsSection from "./AccountSettingsSection";

/* An empty form. */
const INITIAL_VALUES: ChangePasswordValues = {
  currentPassword: "",
  password: "",
  passwordRepeat: "",
};

type AccountSettingsPasswordFormProps = {
  /**
   * True for an account created with Google or Facebook: it has no
   * password to change, so the form is shown disabled with a note.
   */
  isDisabled?: boolean;
};

/**
 * Changes the password. Every other device is signed out; this one stays
 * signed in. Closing the "saved" pop-up reloads the page, so the fields
 * come back clean (no browser autofill highlight, no "required" errors).
 */
export default function AccountSettingsPasswordForm({
  isDisabled = false,
}: AccountSettingsPasswordFormProps) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <AccountSettingsSection
      title="Пароль"
      description={
        isDisabled
          ? "Кабінет створено через Google або Facebook, тому пароля в ньому немає і змінити його не можна."
          : "Після зміни пароля на інших пристроях потрібно буде увійти знову."
      }
    >
      <Formik
        initialValues={INITIAL_VALUES}
        validationSchema={changePasswordSchema}
        onSubmit={async (
          { currentPassword, password },
          { setFieldError, setStatus }
        ) => {
          setStatus(null);
          const { error } = await changePassword(currentPassword, password);
          if (error?.code === "INVALID_PASSWORD") {
            setFieldError("currentPassword", "Невірний поточний пароль");
            return;
          }
          if (error) {
            setStatus(
              error.status === 429
                ? "Забагато спроб. Зачекайте кілька хвилин."
                : "Не вдалося змінити пароль. Спробуйте ще раз."
            );
            return;
          }
          setIsSaved(true);
        }}
      >
        {({ errors, touched, status, isSubmitting }) => (
          <Form noValidate>
            <fieldset
              disabled={isDisabled}
              className="flex flex-col gap-5 md:max-w-[420px] disabled:opacity-60"
            >
              <FormPasswordInput
                fieldName="currentPassword"
                placeholder="Поточний пароль"
                isRequired
                errors={errors}
                touched={touched}
              />
              <FormPasswordInput
                fieldName="password"
                placeholder="Новий пароль"
                isRequired
                errors={errors}
                touched={touched}
              />
              <FormPasswordInput
                fieldName="passwordRepeat"
                placeholder="Повторіть новий пароль"
                isRequired
                errors={errors}
                touched={touched}
              />
              {!!status && (
                <p role="alert" className="text-[12px] text-accent">
                  {status}
                </p>
              )}
              <MainButton
                type="submit"
                className="h-[45px] md:w-[220px]"
                disabled={isSubmitting}
                isLoading={isSubmitting}
                loadingText="Збереження..."
              >
                Змінити пароль
              </MainButton>
            </fieldset>
          </Form>
        )}
      </Formik>
      <AccountSettingsSaved
        isShown={isSaved}
        setIsShown={() => window.location.reload()}
        description="Пароль змінено."
      />
    </AccountSettingsSection>
  );
}
