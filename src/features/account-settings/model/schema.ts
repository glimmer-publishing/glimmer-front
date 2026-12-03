import * as yup from "yup";
import { DeliveryService, DeliveryType } from "@/shared/config/enums";
import {
  FIELD_ERRORS,
  addressField,
  branchNumberField,
  cityField,
  cityRefField,
  nameField,
  newPasswordField,
  passwordRepeatField,
  phoneField,
} from "@/shared/lib/form/fields";

/**
 * The saved checkout details. Every field may stay empty, but what is
 * filled in follows checkout's own rules (shared/lib/form/fields),
 * so saved details always pass checkout.
 */
export const checkoutDetailsSchema = yup.object({
  name: nameField({ required: false }),
  surname: nameField({ required: false }),
  phone: phoneField({ required: false }),
  deliveryService: yup
    .mixed<DeliveryService>()
    .oneOf(Object.values(DeliveryService)),
  deliveryType: yup.mixed<DeliveryType>().oneOf(Object.values(DeliveryType)),
  city: cityField().default(""),
  cityRef: cityRefField(),
  branchNumber: branchNumberField().default(""),
  address: addressField().default(""),
});

/* A password change: the current one and the new one typed twice. */
export const changePasswordSchema = yup.object({
  currentPassword: yup.string().required(FIELD_ERRORS.required),
  password: newPasswordField(),
  passwordRepeat: passwordRepeatField(),
});

export type CheckoutDetailsValues = yup.InferType<typeof checkoutDetailsSchema>;
export type ChangePasswordValues = yup.InferType<typeof changePasswordSchema>;
