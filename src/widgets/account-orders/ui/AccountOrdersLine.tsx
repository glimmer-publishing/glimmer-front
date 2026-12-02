import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatHryvnia } from "@/entities/cart/lib/money";
import type { CustomerOrderLine } from "@/entities/order/model/types";
import { productHref } from "@/entities/product/lib/productHref";

type AccountOrdersLineProps = {
  /* The book. */
  line: CustomerOrderLine;
  /* What goes on the right, such as the review button. */
  action?: ReactNode;
};

/**
 * One book of an order: cover, title, quantity and price. The cover and
 * title link to the book while it is still on the site.
 */
export default function AccountOrdersLine({
  line,
  action,
}: AccountOrdersLineProps) {
  const href =
    line.product && productHref(line.product.categorySlug, line.product.slug);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex flex-1 gap-4 min-w-0">
        <AccountOrdersCover line={line} href={href} />
        <div className="flex flex-col gap-1.5 min-w-0">
          {href ? (
            <Link
              href={href}
              className="text-[14px] lg:text-[17px] font-medium leading-[120%] xl:hover:text-main focus-visible:text-main transition duration-300 ease-in-out"
            >
              {line.title}
            </Link>
          ) : (
            <p className="text-[14px] lg:text-[17px] font-medium leading-[120%]">
              {line.title}
            </p>
          )}
          {!!line.author && (
            <p className="text-[11px] lg:text-[13px] font-light text-placeholder">
              {line.author}
            </p>
          )}
          <p className="text-[11px] lg:text-[13px]">
            Кількість: {line.quantity} шт
          </p>
          <p className="flex items-baseline gap-2">
            <span className="text-[14px] lg:text-[17px] font-semibold">
              {formatHryvnia(line.unitPrice)}&nbsp;грн
            </span>
            {line.basePrice !== null && line.basePrice > line.unitPrice && (
              <span className="text-[11px] lg:text-[13px] text-placeholder line-through">
                {formatHryvnia(line.basePrice)}&nbsp;грн
              </span>
            )}
          </p>
          {!line.product && (
            <p className="text-[11px] lg:text-[12px] text-placeholder">
              Цієї книги вже немає на сайті
            </p>
          )}
        </div>
      </div>
      {!!action && <div className="sm:w-[220px] shrink-0">{action}</div>}
    </div>
  );
}

type AccountOrdersCoverProps = {
  /* The book. */
  line: CustomerOrderLine;
  /* The book's page, or null when it is gone. */
  href: string | null;
};

/* The cover, linked to the book while it is on the site. */
function AccountOrdersCover({ line, href }: AccountOrdersCoverProps) {
  return (
    <div
      className={`relative shrink-0 w-[70px] lg:w-[90px] aspect-[3/4] overflow-hidden rounded-[6px] bg-gray ${line.product ? "" : "opacity-60"}`}
    >
      {!line.mainImage && <span className="sr-only">{line.title}</span>}
      {!!line.mainImage && !!href && (
        <Link href={href} aria-label={line.title}>
          <Image
            src={line.mainImage}
            alt={line.title}
            fill
            sizes="90px"
            className="object-cover"
          />
        </Link>
      )}
      {!!line.mainImage && !href && (
        <Image
          src={line.mainImage}
          alt={line.title}
          fill
          sizes="90px"
          className="object-cover grayscale"
        />
      )}
    </div>
  );
}
