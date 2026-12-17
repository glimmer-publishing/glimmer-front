"use client";
import { Product } from "@/types/product";
import { useEffect, useState } from "react";
import { useReviewedProductsStore } from "@/store/reviewedProductsStore";
import Container from "@/components/shared/container/Container";
import OrderProduct from "./OrderProduct";
import ImagePicker from "./ImagePicker";
import Description from "./Description";
import ReadPassage from "./ReadPassage";
import Features from "./Features";
import Reviews from "./Reviews";
import ProductDetails from "./ProductDetails";

interface ProductInfoProps {
  currentProduct: Product;
}

export default function ProductInfo({ currentProduct }: ProductInfoProps) {
  const { addReviewedProduct } = useReviewedProductsStore();

  /* Every `ImageGallery` binds its key handler to `document`, so without this
     the arrow keys drive every gallery on the page at once - including the one
     hidden behind an open modal. Lifted here because the two galleries are
     siblings and neither can see the other's state. */
  const [isReadPassageShown, setIsReadPassageShown] = useState(false);
  const [isBonusChapterShown, setIsBonusChapterShown] = useState(false);

  const {
    description,
    bookScreens,
    bonusChapterScreens,
    features,
    reviews,
    gallery,
  } = currentProduct;

  /** Studio can leave an emptied image array as `[]`, which is truthy. */
  const hasBookScreens = !!bookScreens?.length;
  const hasBonusChapter = !!bonusChapterScreens?.length;

  useEffect(() => {
    if (currentProduct) {
      addReviewedProduct(currentProduct);
    }
  }, [currentProduct, addReviewedProduct]);

  return (
    <section className="pb-8 lg:pb-10">
      <Container className="md:flex gap-5">
        <div className="md:w-[calc(50%-10px)]">
          <ImagePicker
            photos={gallery}
            productTitle={currentProduct.title}
            isOverlayShown={isReadPassageShown || isBonusChapterShown}
          />
          <div className="hidden md:block">
            <Reviews reviews={reviews} currentProduct={currentProduct} />
          </div>
        </div>
        <div className="md:w-[calc(50%-10px)]">
          <ProductDetails currentProduct={currentProduct} />
          <OrderProduct currentProduct={currentProduct} />
          {(!!description || hasBookScreens || hasBonusChapter) && (
            <div className="flex flex-col gap-4 lg:gap-6 py-4 lg:py-6">
              {!!description && <Description description={description} />}
              {hasBookScreens && (
                <ReadPassage
                  pages={bookScreens}
                  title="Читати уривок"
                  altLabel="Уривок книги"
                  currentProduct={currentProduct}
                  isModalShown={isReadPassageShown}
                  setIsModalShown={setIsReadPassageShown}
                />
              )}
              {hasBonusChapter && (
                <ReadPassage
                  pages={bonusChapterScreens}
                  title="Читати бонусний розділ"
                  altLabel="Бонусний розділ книги"
                  buttonVariant="primary"
                  currentProduct={currentProduct}
                  isModalShown={isBonusChapterShown}
                  setIsModalShown={setIsBonusChapterShown}
                />
              )}
            </div>
          )}
          {features ? <Features features={features} /> : null}
          <div className="md:hidden">
            <Reviews reviews={reviews} currentProduct={currentProduct} />
          </div>
        </div>
      </Container>
    </section>
  );
}
