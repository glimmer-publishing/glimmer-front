import "server-only";

/**
 * What every mirrored KeyCRM order is read with. Shared by the KeyCRM
 * repositories in this folder only.
 */
export const KEYCRM_ORDER_INCLUDES = "buyer,products,shipping,payments";

/* KeyCRM's largest page. */
export const KEYCRM_PAGE_SIZE = 50;
