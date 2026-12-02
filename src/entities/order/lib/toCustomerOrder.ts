import { paymentLabel } from "@/shared/config/enumKeys";
import { getKyivDate } from "@/shared/lib/date/getKyivDate";
import type { CustomerOrder, OrderProduct, StoredOrder } from "../model/types";

/**
 * A stored order as the cabinet shows it, with each book matched to the
 * catalog by id (site orders) or SKU (orders from KeyCRM): a book still on the site has
 * a link and a cover, and a pre-order book's date is the catalog's current
 * one.
 */
export const toCustomerOrder = (
  order: StoredOrder,
  products: OrderProduct[]
): CustomerOrder => {
  const byId = new Map(products.map((product) => [product.id, product]));
  const bySku = new Map(
    products
      .filter((product) => product.sku)
      .map((product) => [product.sku as string, product])
  );

  return {
    orderNumber: String(order.keycrmId),
    orderedAt: getKyivDate(order.orderedAt),
    status: order.status,
    lines: order.lines.map((line) => {
      const product =
        (line.productId && byId.get(line.productId)) || bySku.get(line.sku);
      return {
        key: line.key,
        title: line.title,
        author: line.author,
        mainImage: product?.mainImage ?? null,
        quantity: line.quantity,
        basePrice: line.basePrice,
        unitPrice: line.unitPrice,
        product: product?.page ?? null,
        preOrderShippingDate:
          (product?.isPreOrder && product.preOrderShippingDate) ||
          line.preOrderShippingDate,
      };
    }),
    goodsTotal: order.goodsTotal,
    discount:
      order.goodsTotal === null
        ? 0
        : Math.max(0, order.goodsTotal - order.total),
    promocode: order.promocode,
    total: order.total,
    payment: paymentLabel(order.payment),
    delivery: {
      service: order.delivery.service,
      type: order.delivery.type,
      city: order.delivery.city,
      branchNumber: order.delivery.branchNumber,
      address: order.delivery.address,
      recipientName: order.recipientName || order.buyerName,
      recipientPhone: order.recipientPhone || order.phone,
    },
    trackingNumber: order.trackingCode,
    shippingDate: order.shippingDate,
  };
};
