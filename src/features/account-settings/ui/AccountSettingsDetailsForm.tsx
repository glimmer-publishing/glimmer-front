"use client";

import { ReactNode, useState } from "react";
import { Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import type { AccountProfile } from "@/entities/account/model/types";
import { DeliveryService, DeliveryType } from "@/shared/config/enums";
import { PHONE_FORMAT } from "@/shared/lib/text/regex";
import FormInput from "@/shared/ui/form/FormInput";
import MainButton from "@/shared/ui/main-button/MainButton";
import { saveProfile } from "../api/saveProfile";
import {
  checkoutDetailsSchema,
  type CheckoutDetailsValues,
} from "../model/schema";
import AccountSettingsSaved from "./AccountSettingsSaved";
import AccountSettingsSection from "./AccountSettingsSection";

type AccountSettingsDetailsFormProps = {
  /* The account with its saved details. */
  profile: AccountProfile;
  /**
   * The delivery fields: checkout's own service, type and Nova Poshta
   * lookups, so what is saved here is what checkout can use.
   */
  deliveryFields: ReactNode;
};

/**
 * The one saved set of checkout details: contacts and delivery. They
 * pre-fill checkout and are overwritten by each new order. The email is
 * the account's and cannot be changed here.
 */
export default function AccountSettingsDetailsForm({
  profile,
  deliveryFields,
}: AccountSettingsDetailsFormProps) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);

  const initialValues: CheckoutDetailsValues = {
    name: profile.name,
    surname: profile.surname,
    phone: profile.phone,
    deliveryService: profile.deliveryService || DeliveryService.NOVA_POSHTA,
    deliveryType: profile.deliveryType || DeliveryType.BRANCH,
    city: profile.city,
    cityRef: profile.cityRef,
    branchNumber: profile.branchNumber,
    address: profile.address,
  };

  return (
    <AccountSettingsSection
      title="Дані для оформлення замовлення"
      description="Підставляються у форму замовлення й оновлюються після кожного нового замовлення."
    >
      <Formik
        initialValues={initialValues}
        validationSchema={checkoutDetailsSchema}
        onSubmit={async (values, { setErrors, setStatus }) => {
          setStatus(null);
          const result = await saveProfile(values);
          switch (result.status) {
            case "ok":
              setIsSaved(true);
              router.refresh();
              return;
            case "invalid":
              setErrors(result.fieldErrors);
              return;
            case "signedOut":
              router.refresh();
              return;
            default:
              setStatus("Не вдалося зберегти. Спробуйте ще раз.");
          }
        }}
      >
        {({ errors, touched, status, isSubmitting }) => (
          <Form className="flex flex-col gap-6" noValidate>
            <div className="grid gap-5 md:grid-cols-2">
              <FormInput
                fieldName="name"
                placeholder="Ім'я"
                errors={errors}
                touched={touched}
              />
              <FormInput
                fieldName="surname"
                placeholder="Прізвище"
                errors={errors}
                touched={touched}
              />
              <FormInput
                fieldName="phone"
                inputType="tel"
                placeholder="Номер телефону"
                errors={errors}
                touched={touched}
                format={PHONE_FORMAT}
              />
              <div className="flex flex-col justify-center px-4 py-2 rounded-full border-2 border-gray bg-gray/40">
                <span className="text-[10px] text-placeholder">
                  Електронна пошта
                </span>
                <span className="text-[13px] truncate">{profile.email}</span>
              </div>
            </div>
            <fieldset>
              <legend className="mb-3 text-[12px] lg:text-[14px] font-medium">
                Доставка
              </legend>
              {deliveryFields}
            </fieldset>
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
              Зберегти
            </MainButton>
          </Form>
        )}
      </Formik>
      <AccountSettingsSaved
        isShown={isSaved}
        setIsShown={setIsSaved}
        description="Дані підставлятимуться у форму замовлення."
      />
    </AccountSettingsSection>
  );
}
