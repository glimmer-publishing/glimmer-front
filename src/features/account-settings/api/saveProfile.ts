"use server";
import { ValidationError } from "yup";
import { getCurrentAccount } from "@/entities/account/api/getCurrentAccount";
import { saveAccountProfile } from "@/entities/account/api/saveAccountProfile";
import {
  checkoutDetailsSchema,
  type CheckoutDetailsValues,
} from "../model/schema";

/* What saveProfile answers. */
export type SaveProfileResult =
  | { status: "ok" }
  /* The first error of each field, in the form's own messages. */
  | {
      status: "invalid";
      fieldErrors: Partial<Record<keyof CheckoutDetailsValues, string>>;
    }
  | { status: "signedOut" }
  | { status: "error" };

/**
 * Saves the signed-in account's checkout details, validated with the
 * form's own schema. The email is the account's and is not taken from the
 * browser.
 */
export async function saveProfile(values: unknown): Promise<SaveProfileResult> {
  const account = await getCurrentAccount();
  if (account.state !== "signedIn") return { status: "signedOut" };

  let details: CheckoutDetailsValues;
  try {
    details = await checkoutDetailsSchema.validate(values, {
      abortEarly: false,
      stripUnknown: true,
    });
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    const fieldErrors: Extract<
      SaveProfileResult,
      { status: "invalid" }
    >["fieldErrors"] = {};
    error.inner.forEach(({ path, message }) => {
      const field = path as keyof CheckoutDetailsValues | undefined;
      if (field && !fieldErrors[field]) fieldErrors[field] = message;
    });
    return { status: "invalid", fieldErrors };
  }

  try {
    await saveAccountProfile(account.user.id, {
      name: details.name,
      surname: details.surname,
      phone: details.phone,
      deliveryService: details.deliveryService ?? "",
      deliveryType: details.deliveryType ?? "",
      city: details.city,
      cityRef: details.cityRef,
      branchNumber: details.branchNumber,
      address: details.address,
    });
    return { status: "ok" };
  } catch (error) {
    console.error(`Saving the profile of ${account.user.id} failed:`, error);
    return { status: "error" };
  }
}
