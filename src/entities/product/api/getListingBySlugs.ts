import "server-only";
import { listProducts } from "../lib/listProducts";
import { orderBySlugs } from "../lib/orderBySlugs";
import { ListingParams } from "../lib/listingParams";
import { ProductListingResponse } from "../model/types";
import { getProductsBySlugs } from "./getProducts";

/**
 * The listing of the products with these slugs, for GET /api/products. The
 * products keep the order of the slugs, so the default sort lists them as
 * the browser saved them, the same as the favorites page's snapshots.
 */
export const getListingBySlugs = async (
  slugs: string[],
  params: ListingParams
): Promise<ProductListingResponse> => {
  const wanted = [...new Set(slugs)].filter(Boolean);
  const products = orderBySlugs(await getProductsBySlugs(wanted), wanted);

  return {
    listing: products.length ? listProducts(products, params) : null,
  };
};
