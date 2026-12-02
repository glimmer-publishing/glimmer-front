import "server-only";
import { fetchSanityDataServer } from "@/shared/api/sanity/fetch";
import type { OrderProduct } from "../../model/types";

/**
 * The books of an account's orders, by Sanity id (orders placed on the site)
 * or by SKU (orders from KeyCRM), for links, covers and live pre-order dates.
 */
const orderProductsQuery = `*[_type == "product" && (_id in $ids || sku in $skus)]{
  "id": _id,
  sku,
  "slug": slug.current,
  "categorySlug": category->slug.current,
  "mainImage": gallery[0].asset->url,
  status,
  preOrderShippingDate
}`;

/* A book as orderProductsQuery returns it. */
type OrderProductResult = {
  id: string;
  sku?: string | null;
  slug?: string | null;
  categorySlug?: string | null;
  mainImage?: string | null;
  status?: string | null;
  preOrderShippingDate?: string | null;
};

/* A query result as the order entity's product. */
const toOrderProduct = (result: OrderProductResult): OrderProduct => ({
  id: result.id,
  sku: result.sku ?? null,
  page:
    result.slug && result.categorySlug
      ? { slug: result.slug, categorySlug: result.categorySlug }
      : null,
  mainImage: result.mainImage ?? null,
  isPreOrder: result.status === "preOrder",
  preOrderShippingDate: result.preOrderShippingDate ?? null,
});

/**
 * The catalog's current data for these books, through the tagged, cached
 * Sanity read. A failed read gives [] (the orders still show, without
 * covers or links).
 */
export const fetchOrderProducts = async ({
  ids,
  skus,
}: {
  ids: string[];
  skus: string[];
}): Promise<OrderProduct[]> => {
  const results: OrderProductResult[] =
    (await fetchSanityDataServer(
      orderProductsQuery,
      { ids, skus },
      { throwError: false }
    )) ?? [];
  return results.map(toOrderProduct);
};
