import "server-only";
import { deleteSessionUser } from "./betterAuth/deleteSessionUser";

/**
 * Deletes the signed-in account: sessions, credentials and saved details.
 * Its order copies are the order entity's (deleteCustomerOrders).
 */
export const deleteCurrentUser = () => deleteSessionUser();
