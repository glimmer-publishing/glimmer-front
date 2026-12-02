import * as yup from "yup";
import {
  DeliveryService,
  DeliveryType,
  PaymentOption,
} from "@/shared/config/enums";
import { MAX_PROMO_LENGTH } from "@/entities/cart/model/constants";
import type { AccountProfile } from "@/entities/account/model/types";
import {
  FIELD_ERRORS,
  nameField,
  phoneField,
} from "@/shared/lib/form/contactFields";
import { emailRegex } from "@/shared/lib/text/regex";
import { paymentError } from "../lib/paymentRules";

/* Field error messages shared by several fields. */
const { required: REQUIRED, tooLong: TOO_LONG } = FIELD_ERRORS;

/* Whether a delivery type needs a branch or parcel locker number. */
const needsBranch = (type: string) =>
  type === DeliveryType.BRANCH || type === DeliveryType.PARCEL_LOCKER;

/**
 * The checkout form, validated by the form in the browser and again by
 * createOrder on the server, so both reject the same input.
 */
export const checkoutSchema = yup.object({
  name: nameField({ required: true }),
  surname: nameField({ required: true }),
  phone: phoneField({ required: true }),
  email: yup
    .string()
    .trim()
    .max(100, TOO_LONG)
    .matches(emailRegex, "Введіть валідний email")
    .required(REQUIRED),
  deliveryService: yup
    .mixed<DeliveryService>()
    .oneOf(Object.values(DeliveryService), "Оберіть сервіс доставки")
    .required("Оберіть сервіс доставки"),
  deliveryType: yup
    .mixed<DeliveryType>()
    .oneOf(Object.values(DeliveryType), "Оберіть спосіб доставки")
    .required("Оберіть спосіб доставки"),
  city: yup.string().trim().max(150, TOO_LONG).required(REQUIRED),
  /**
   * Nova Poshta's Ref of the picked city; empty for Укрпошта. Not sent to
   * KeyCRM: it lets a signed-in customer's saved city count as picked.
   */
  cityRef: yup.string().trim().max(64, TOO_LONG).default(""),
  branchNumber: yup
    .string()
    .trim()
    .max(200, TOO_LONG)
    .when("deliveryType", {
      is: needsBranch,
      then: (schema) => schema.required(REQUIRED),
      otherwise: (schema) => schema.notRequired(),
    })
    .default(""),
  address: yup
    .string()
    .trim()
    .max(200, TOO_LONG)
    .when("deliveryType", {
      is: DeliveryType.COURIER,
      then: (schema) => schema.required(REQUIRED),
      otherwise: (schema) => schema.notRequired(),
    })
    .default(""),
  payment: yup
    .mixed<PaymentOption>()
    .oneOf(Object.values(PaymentOption), "Оберіть спосіб оплати")
    .required("Оберіть спосіб оплати")
    .test("payment-allowed", (payment, { parent, createError }) => {
      const error =
        payment && paymentError(payment, parent.deliveryService, null);
      return error ? createError({ message: error }) : true;
    }),
  message: yup.string().trim().max(1000, TOO_LONG).default(""),
  promocode: yup.string().trim().max(MAX_PROMO_LENGTH, TOO_LONG).default(""),
});

/* The checkout form's values, as the schema cleans them. */
export type CheckoutValues = yup.InferType<typeof checkoutSchema>;

/**
 * The form's starting values: empty, or a signed-in customer's saved
 * details and account email.
 */
export const initialCheckoutValues = (
  promocode: string | null,
  profile?: AccountProfile | null
) => ({
  name: profile?.name ?? "",
  surname: profile?.surname ?? "",
  phone: profile?.phone ?? "",
  email: profile?.email ?? "",
  deliveryService: profile?.deliveryService || DeliveryService.NOVA_POSHTA,
  deliveryType: profile?.deliveryType || DeliveryType.BRANCH,
  city: profile?.city ?? "",
  cityRef: profile?.cityRef ?? "",
  branchNumber: profile?.branchNumber ?? "",
  address: profile?.address ?? "",
  payment: PaymentOption.CARD,
  message: "",
  promocode: promocode ?? "",
});
