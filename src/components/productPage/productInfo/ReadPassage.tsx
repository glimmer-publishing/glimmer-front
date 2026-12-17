"use client";

import { useState, useRef, useEffect, Dispatch, SetStateAction } from "react";
import ImageGallery from "react-image-gallery";
import MainButton from "@/components/shared/buttons/MainButton";
import Modal from "@/components/shared/modals/Modal";
import Backdrop from "@/components/shared/backdrop/Backdrop";
import ArrowIcon from "@/components/shared/icons/ArrowIcon";
import { useScreenWidth } from "@/hooks/useScreenWidth";
import MarqueeLine from "@/components/shared/marquee/MarqueeLine";
import ImageViewer from "@/components/shared/imageViewer/ImageViewer";
import { useImageTap } from "@/hooks/useImageTap";
import FavoriteButton from "./FavoriteButton";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cartStore";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";
import { trackAddToCart } from "@/utils/ecommerceTracking";
import {
  PRODUCT_IMAGE_QUALITY,
  sanityImageSrcSet,
  sanityImageUrl,
} from "@/utils/sanityImage";

interface ReadPassageProps {
  /** Page images: the passage (`bookScreens`) or the bonus chapter. */
  pages: string[];
  /** Button label, reused as the modal title. */
  title: string;
  /** Alt text prefix, e.g. "Уривок книги" - the product title is appended. */
  altLabel: string;
  /** Filled (blue) or outlined button. */
  buttonVariant?: "primary" | "bordered";
  currentProduct: Product;
  isModalShown: boolean;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
}

export default function ReadPassage({
  pages,
  title,
  altLabel,
  buttonVariant = "bordered",
  currentProduct,
  isModalShown,
  setIsModalShown,
}: ReadPassageProps) {
  const screenWidth = useScreenWidth();
  const isDesktop = screenWidth >= 768;

  const { addToCart } = useCartStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isViewerShown, setIsViewerShown] = useState(false);
  const galleryRef = useRef<ImageGallery | null>(null);

  const altPrefix = `${altLabel}: ${currentProduct.title}`;
  const imageTapHandlers = useImageTap(() => setIsViewerShown(true));

  /* Modal keeps its children mounted while closed, so the gallery is only
     rendered once the modal has been opened - no passage page is fetched
     before that. Latched: once opened it stays mounted and keeps its
     position. */
  const [hasBeenOpened, setHasBeenOpened] = useState(false);
  useEffect(() => {
    if (isModalShown) setHasBeenOpened(true);
  }, [isModalShown]);

  const galleryItems = pages.map((photo, index) => ({
    original: sanityImageUrl(photo, {
      width: 842,
      quality: PRODUCT_IMAGE_QUALITY,
    }),
    srcSet: sanityImageSrcSet(photo, [480, 640, 842, 1080]),
    sizes: "(min-width: 768px) 421px, 320px",
    thumbnail: sanityImageUrl(photo, {
      width: 96,
      quality: PRODUCT_IMAGE_QUALITY,
    }),
    originalAlt: `${altPrefix}, сторінка ${index + 1}`,
    thumbnailAlt: `${altPrefix}, мініатюра ${index + 1}`,
    thumbnailHeight: 48,
    thumbnailWidth: 48,
    originalClass:
      "rounded-[8px] tabxl:rounded-[12px] overflow-hidden px-[1px] cursor-zoom-in",
    thumbnailClass: "custom-thumbnail",
  }));

  const handleSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        exit="exit"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInAnimation({ scale: 0.95, delay: 0.4 })}
      >
        <MainButton
          onClick={() => setIsModalShown(true)}
          variant={buttonVariant}
          className="h-[45px]"
        >
          {title}
        </MainButton>
      </motion.div>
      <Modal
        headerTitle={title}
        isPopUpShown={isModalShown}
        setIsPopUpShown={setIsModalShown}
      >
        <div className="book-screens w-full max-w-[320px] md:max-w-[580px] mx-auto lg:mx-0 overflow-visible">
          {hasBeenOpened && (
            <div {...imageTapHandlers}>
              <ImageGallery
                ref={(ref) => {
                  galleryRef.current = ref;
                }}
                items={galleryItems}
                lazyLoad
                showPlayButton={false}
                showFullscreenButton={false}
                showThumbnails={isDesktop}
                useBrowserFullscreen={false}
                showBullets={false}
                slideOnThumbnailOver={true}
                disableThumbnailScroll={false}
                thumbnailPosition="left"
                startIndex={currentIndex}
                onSlide={handleSlide}
                disableKeyDown={!isModalShown || isViewerShown}
                renderLeftNav={(onClick, disabled) => (
                  <button
                    type="button"
                    className="cursor-pointer rotate-90 absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full will-change-transform 
              active:scale-95 active:text-main xl:hover:text-main transition duration-300 ease-in-out"
                    onClick={onClick}
                    disabled={disabled}
                  >
                    <ArrowIcon className="size-6 lg:size-10" />
                  </button>
                )}
                renderRightNav={(onClick, disabled) => (
                  <button
                    type="button"
                    className="cursor-pointer -rotate-90 absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full will-change-transform 
              active:scale-95 active:text-main xl:hover:text-main transition duration-300 ease-in-out"
                    onClick={onClick}
                    disabled={disabled}
                  >
                    <ArrowIcon className="size-6 lg:size-10" />
                  </button>
                )}
              />
            </div>
          )}
          <div className="fixed bottom-0 left-0 md:hidden w-full">
            {isModalShown && <MarqueeLine className="md:hidden mt-2.5 mb-4" />}
            <div className="flex justify-between gap-4 px-5 w-full my-4">
              <FavoriteButton currentProduct={currentProduct} />
              <MainButton
                onClick={() => {
                  addToCart(currentProduct, 1);
                  trackAddToCart(currentProduct, 1);
                }}
                className="h-[45px] lg:max-w-[180px]"
              >
                Купити
              </MainButton>
            </div>
          </div>
        </div>
      </Modal>
      <ImageViewer
        photos={pages}
        isShown={isViewerShown}
        startIndex={currentIndex}
        onClose={() => setIsViewerShown(false)}
        altPrefix={altPrefix}
      />
      <Backdrop
        isVisible={isModalShown}
        onClick={() => {
          setIsModalShown(false);
        }}
      />
    </div>
  );
}
