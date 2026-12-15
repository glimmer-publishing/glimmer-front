"use client";
import { useFormikContext } from "formik";
import { DeliveryType } from "@/shared/config/enums";
import FormInput from "@/shared/ui/form/FormInput";
import type { DeliveryValues } from "@/entities/delivery/model/types";

type PickDeliveryUkrposhtaProps = {
  /* Whether the fields are marked required. */
  isRequired: boolean;
};

/**
 * Укрпошта has no lookup: the city, and the branch number or the courier
 * address, are free text.
 */
export default function PickDeliveryUkrposhta({
  isRequired,
}: PickDeliveryUkrposhtaProps) {
  const { values, errors, touched } = useFormikContext<DeliveryValues>();
  const isCourier = values.deliveryType === DeliveryType.COURIER;

  return (
    <>
      <FormInput
        fieldName="city"
        placeholder="Місто"
        isRequired={isRequired}
        errors={errors}
        touched={touched}
      />
      <FormInput
        fieldName={isCourier ? "address" : "branchNumber"}
        placeholder={
          isCourier
            ? "Адреса"
            : values.deliveryType === DeliveryType.BRANCH
              ? "Номер відділення"
              : "Номер поштомату"
        }
        isRequired={isRequired}
        errors={errors}
        touched={touched}
      />
    </>
  );
}
