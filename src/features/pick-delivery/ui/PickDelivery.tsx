"use client";
import { useEffect, useRef } from "react";
import { useFormikContext } from "formik";
import { DeliveryService } from "@/shared/config/enums";
import type { DeliveryValues } from "@/entities/delivery/model/types";
import PickDeliveryHint from "./PickDeliveryHint";
import PickDeliveryService from "./PickDeliveryService";
import PickDeliveryType from "./PickDeliveryType";
import PickDeliveryNovaPoshta from "./PickDeliveryNovaPoshta";
import PickDeliveryUkrposhta from "./PickDeliveryUkrposhta";

type PickDeliveryProps = {
  /**
   * Whether the address fields are marked required (the asterisk). Off in
   * the saved details, where they may stay empty.
   */
  areFieldsRequired?: boolean;
};

/**
 * The "Доставка" section: service, then delivery type, then the address
 * fields of that service. Changing the service clears the address, since a
 * Nova Poshta branch means nothing to Укрпошта.
 */
export default function PickDelivery({
  areFieldsRequired = true,
}: PickDeliveryProps) {
  const { values, setFieldValue } = useFormikContext<DeliveryValues>();
  const previousService = useRef(values.deliveryService);

  useEffect(() => {
    if (previousService.current === values.deliveryService) return;
    previousService.current = values.deliveryService;

    setFieldValue("city", "");
    setFieldValue("cityRef", "");
    setFieldValue("branchNumber", "");
    setFieldValue("address", "");
  }, [values.deliveryService, setFieldValue]);

  return (
    <>
      <PickDeliveryService />
      <div
        className={`pb-3 transition-[max-height] duration-500 ${
          values.deliveryService ? "max-h-[500px] ease-in" : "max-h-0 ease-out"
        }`}
      >
        <PickDeliveryType />
        <PickDeliveryHint />
        <div className="flex flex-col gap-4">
          {values.deliveryService === DeliveryService.NOVA_POSHTA && (
            <PickDeliveryNovaPoshta isRequired={areFieldsRequired} />
          )}
          {values.deliveryService === DeliveryService.UKRPOSHTA && (
            <PickDeliveryUkrposhta isRequired={areFieldsRequired} />
          )}
        </div>
      </div>
    </>
  );
}
