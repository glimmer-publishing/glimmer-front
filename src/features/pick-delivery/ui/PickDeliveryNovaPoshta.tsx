"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFormikContext } from "formik";
import { DeliveryType } from "@/shared/config/enums";
import FormInput from "@/shared/ui/form/FormInput";
import { useFetchNovaPoshtaCities } from "@/entities/delivery/hooks/useFetchNovaPoshtaCities";
import { useFetchNovaPoshtaWarehouses } from "@/entities/delivery/hooks/useFetchNovaPoshtaWarehouses";
import { CITY_SEARCH_MIN_LENGTH } from "@/entities/delivery/model/constants";
import type { DeliveryValues } from "@/entities/delivery/model/types";
import PickDeliveryLocationInput from "./PickDeliveryLocationInput";

/* A city picked from the dropdown, with the Ref its branches load by. */
type PickedCity = {
  description: string;
  ref: string;
};

type PickDeliveryNovaPoshtaProps = {
  /* Whether the fields are marked required. */
  isRequired: boolean;
};

/**
 * Nova Poshta's city, then its branch or parcel locker, both picked from
 * lookups made through our server; a courier delivery takes a free-text
 * address instead of the branch. Mounted only while Nova Poshta is the
 * service, so switching away and back starts from scratch.
 */
export default function PickDeliveryNovaPoshta({
  isRequired,
}: PickDeliveryNovaPoshtaProps) {
  const { values, errors, touched, setFieldValue } =
    useFormikContext<DeliveryValues>();

  const [cityQuery, setCityQuery] = useState("");
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  /**
   * Only a picked city counts: PickDeliveryLocationInput clears unpicked text on
   * blur, and editing the text un-picks it. A saved city from the account
   * starts as picked, with its Ref.
   */
  const [pickedCity, setPickedCity] = useState<PickedCity | null>(() =>
    values.city && values.cityRef
      ? { description: values.city, ref: values.cityRef }
      : null
  );
  const cityRef =
    pickedCity && pickedCity.description === values.city
      ? pickedCity.ref
      : null;
  /* The branch was saved with this city, so it starts as picked too. */
  const [isBranchSaved] = useState(() => !!cityRef && !!values.branchNumber);
  const previousCityRef = useRef(cityRef);

  const [warehouseQuery, setWarehouseQuery] = useState("");
  const [isWarehouseDropdownOpen, setIsWarehouseDropdownOpen] = useState(false);

  const cities = useFetchNovaPoshtaCities(cityQuery);
  const { warehouses, isLoading: isLoadingWarehouses } =
    useFetchNovaPoshtaWarehouses(cityRef);

  /* Branches whose name contains what the customer typed. */
  const warehouseOptions = useMemo(() => {
    const term = warehouseQuery.trim().toLowerCase();
    if (!term) return [];

    return warehouses
      .filter((w) => w.Description.toLowerCase().includes(term))
      .map((w) => ({ key: w.Ref, description: w.Description }));
  }, [warehouses, warehouseQuery]);

  /**
   * A different city (or none) makes the chosen branch meaningless. Only a
   * change counts, so a saved city and branch survive the first render.
   */
  useEffect(() => {
    if (previousCityRef.current === cityRef) return;
    previousCityRef.current = cityRef;
    setFieldValue("cityRef", cityRef ?? "");
    setFieldValue("branchNumber", "");
    setWarehouseQuery("");
    setIsWarehouseDropdownOpen(false);
  }, [cityRef, setFieldValue]);

  return (
    <>
      <PickDeliveryLocationInput
        fieldName="city"
        placeholder="Назва населеного пункту"
        isRequired={isRequired}
        options={cities.options}
        isLoading={cities.isLoading}
        emptyMessage={cities.hasResult ? "Нічого не знайдено" : undefined}
        isDropDownOpen={isCityDropdownOpen}
        setIsDropDownOpen={setIsCityDropdownOpen}
        isInitiallyPicked={!!pickedCity}
        onChange={(e) => {
          setCityQuery(e.target.value);
          setIsCityDropdownOpen(
            e.target.value.trim().length >= CITY_SEARCH_MIN_LENGTH
          );
        }}
        onSelect={(city) => {
          setPickedCity({ description: city.description, ref: city.key });
          setIsCityDropdownOpen(false);
        }}
      />

      {values.deliveryType === DeliveryType.COURIER ? (
        <FormInput
          fieldName="address"
          placeholder="Адреса"
          isRequired={isRequired}
          errors={errors}
          touched={touched}
        />
      ) : (
        <PickDeliveryLocationInput
          fieldName="branchNumber"
          isRequired={isRequired}
          placeholder={
            values.deliveryType === DeliveryType.BRANCH
              ? "Номер відділення"
              : "Номер поштомату"
          }
          options={warehouseOptions}
          isLoading={isLoadingWarehouses}
          isDropDownOpen={isWarehouseDropdownOpen}
          setIsDropDownOpen={setIsWarehouseDropdownOpen}
          isInitiallyPicked={isBranchSaved}
          onChange={(e) => {
            setWarehouseQuery(e.target.value);
            setIsWarehouseDropdownOpen(!!e.target.value.trim());
          }}
          onSelect={() => setIsWarehouseDropdownOpen(false)}
        />
      )}
    </>
  );
}
