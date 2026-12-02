import * as yup from "yup";
import { DeliveryService, DeliveryType } from "@/shared/config/enums";
import {
  FIELD_ERRORS,
  nameField,
  phoneField,
} from "@/shared/lib/form/contactFields";

/* Field error messages shared by several fields. */
const { required: REQUIRED, tooLong: TOO_LONG } = FIELD_ERRORS;

/**
 * The saved checkout details. Every field may stay empty, but what is
 * filled in follows checkout's own rules (shared/lib/form/contactFields),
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
  city: yup.string().trim().max(150, TOO_LONG).default(""),
  /* Nova Poshta's city Ref, set when the city is picked from the lookup. */
  cityRef: yup.string().trim().max(64, TOO_LONG).default(""),
  branchNumber: yup.string().trim().max(200, TOO_LONG).default(""),
  address: yup.string().trim().max(200, TOO_LONG).default(""),
});

/* A password change: the current one and the new one typed twice. */
export const changePasswordSchema = yup.object({
  currentPassword: yup.string().required(REQUIRED),
  password: yup
    .string()
    .min(8, "Пароль має містити щонайменше 8 символів")
    .max(128, TOO_LONG)
    .required(REQUIRED),
  passwordRepeat: yup
    .string()
    .oneOf([yup.ref("password")], "Паролі не збігаються")
    .required(REQUIRED),
});

export type CheckoutDetailsValues = yup.InferType<typeof checkoutDetailsSchema>;
export type ChangePasswordValues = yup.InferType<typeof changePasswordSchema>;
