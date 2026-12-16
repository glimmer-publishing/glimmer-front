"use client";
import { ReactNode } from "react";
import { Form, Formik } from "formik";
import { useFetchAccountProfile } from "@/entities/account/hooks/useFetchAccountProfile";
import { useFetchCartQuote } from "@/entities/cart/hooks/useFetchCartQuote";
import { useQuotePricesChanged } from "../hooks/useQuotePricesChanged";
import { useSubmitOrder } from "../hooks/useSubmitOrder";
import {
  checkoutSchema,
  initialCheckoutValues,
  type CheckoutValues,
} from "../model/schema";
import type { CheckoutNotice } from "../model/types";
import CheckoutCustomerColumn from "./CheckoutCustomerColumn";
import CheckoutOrderColumn from "./CheckoutOrderColumn";

type CheckoutFormProps = {
  /* Shows the customer why the order did not go through. */
  onNotice: (notice: CheckoutNotice) => void;
  /* The cart's lines, shown under "Інформація про замовлення". */
  cartList: ReactNode;
  /* The delivery fields (features/pick-delivery), under "Доставка". */
  deliveryFields: ReactNode;
  /* The cart's totals, with the form's submit button as their action. */
  renderTotal: (submit: ReactNode) => ReactNode;
};

/**
 * The checkout form. The cart, totals and payment options shown come from
 * the server's quote; submitting calls createOrder (useSubmitOrder), which
 * re-validates and re-prices everything before anything is created or
 * charged. The cart may first be drawn from its snapshot; if the server's
 * prices then differ, the totals say so. A signed-in customer's saved
 * details fill the form. Until the cart is read from localStorage and,
 * for a signed-in customer, the details have arrived, it holds a blank
 * screen's height.
 */
export default function CheckoutForm({
  onNotice,
  cartList,
  deliveryFields,
  renderTotal,
}: CheckoutFormProps) {
  const { quote, items, promoCode, hydrated, isFetching, isPlaceholderData } =
    useFetchCartQuote();
  const { submitOrder, isSubmitting } = useSubmitOrder(
    { quote, isPlaceholderData, items, promoCode },
    onNotice
  );
  const pricesChanged = useQuotePricesChanged(
    quote,
    isPlaceholderData,
    promoCode
  );
  const { profile, isLoading: isProfileLoading } = useFetchAccountProfile();

  /**
   * The form is always taller than the screen, so a screen-high blank keeps
   * the running line, the Telegram block and the footer out of view until it
   * appears, instead of showing them and pushing them down.
   */
  if (!hydrated || isProfileLoading) return <div className="h-dvh" />;

  return (
    <Formik<CheckoutValues>
      initialValues={initialCheckoutValues(promoCode, profile)}
      onSubmit={submitOrder}
      validationSchema={checkoutSchema}
      validateOnMount
    >
      <Form className="relative flex flex-col md:flex-row md:gap-8 w-full">
        <CheckoutCustomerColumn quote={quote} deliveryFields={deliveryFields} />
        <CheckoutOrderColumn
          quote={quote}
          isQuoteStale={isFetching || isPlaceholderData}
          isQuoteFetching={isFetching}
          pricesChanged={pricesChanged}
          isSubmitting={isSubmitting}
          cartList={cartList}
          renderTotal={renderTotal}
        />
      </Form>
    </Formik>
  );
}
