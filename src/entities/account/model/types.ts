import type { DeliveryService, DeliveryType } from "@/shared/config/enums";

/**
 * The account and the one saved set of checkout details, which pre-fill the
 * checkout form. Delivery fields are empty strings until something is saved.
 */
export type AccountProfile = {
  email: string;
  name: string;
  surname: string;
  phone: string;
  deliveryService: DeliveryService | "";
  deliveryType: DeliveryType | "";
  city: string;
  /* Nova Poshta's city Ref, so checkout can treat the city as picked. */
  cityRef: string;
  branchNumber: string;
  address: string;
};

/* The signed-in account as the browser sees it. */
export type AccountUser = {
  id: string;
  email: string;
  /* The saved first name, or empty. */
  name: string;
};

/* The saved checkout details, without the account's email. */
export type ProfileDetails = Omit<AccountProfile, "email">;

/* What a server page knows about the visitor from the request's cookies. */
export type CurrentAccount =
  | { state: "signedOut" }
  /* Signed in, email not confirmed yet (sign-in normally prevents this). */
  | { state: "unverified"; email: string }
  | { state: "signedIn"; user: AccountUser };

/* A provider of "Continue with …" sign-in. */
export type SocialProvider = "google" | "facebook";
