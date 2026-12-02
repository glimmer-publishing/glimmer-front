import Link from "next/link";
import { WRITE_REVIEW_HASH } from "@/entities/account/model/constants";
import { productHref } from "@/entities/product/lib/productHref";
import MainButton from "@/shared/ui/main-button/MainButton";

type WriteReviewLinkProps = {
  /* The book's category slug. */
  categorySlug: string;
  /* The book's slug. */
  slug: string;
};

/**
 * "Залишити відгук" outside the product page: opens the book's page with
 * the review form already open.
 */
export default function WriteReviewLink({
  categorySlug,
  slug,
}: WriteReviewLinkProps) {
  return (
    <Link href={`${productHref(categorySlug, slug)}#${WRITE_REVIEW_HASH}`}>
      <MainButton className="h-[45px]">Залишити відгук</MainButton>
    </Link>
  );
}
