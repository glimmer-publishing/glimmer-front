import "server-only";
import type { AccountProfile, AccountUser } from "../model/types";
import { selectProfile } from "./db/selectProfile";

/* The saved details of an account that has saved nothing yet. */
const EMPTY_DETAILS: Omit<AccountProfile, "email"> = {
  name: "",
  surname: "",
  phone: "",
  deliveryService: "",
  deliveryType: "",
  city: "",
  cityRef: "",
  branchNumber: "",
  address: "",
};

/* The account's saved checkout details with its email. */
export const getAccountProfile = async (
  user: Pick<AccountUser, "id" | "email">
): Promise<AccountProfile> => ({
  email: user.email,
  ...((await selectProfile(user.id)) ?? EMPTY_DETAILS),
});
