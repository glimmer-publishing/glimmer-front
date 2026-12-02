"use client";

import { useEffect, useRef, useState } from "react";
import { WRITE_REVIEW_HASH } from "@/entities/account/model/constants";
import MainButton from "@/shared/ui/main-button/MainButton";
import WriteReviewWithNotifications from "./WriteReviewWithNotifications";
import { Product } from "@/entities/product/model/product";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/shared/lib/animation/animationVariants";

type WriteReviewProps = {
  /* The book on this page. */
  currentProduct: Product;
};

/**
 * The "write a review" button and the review form modal it opens. A page
 * opened with #write-review (the account's "Залишити відгук") opens the form
 * right away. The page renders the button twice (mobile and desktop), so
 * only the visible one opens it.
 */
export default function WriteReview({ currentProduct }: WriteReviewProps) {
  const [isWriteReviewModalShown, setIsWriteReviewModalShown] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isRequested = window.location.hash === `#${WRITE_REVIEW_HASH}`;
    const isVisible = buttonRef.current?.offsetParent != null;
    if (!isRequested || !isVisible) return;

    setIsWriteReviewModalShown(true);
    /* Drop the hash so a reload or going back does not reopen it. */
    history.replaceState(
      history.state,
      "",
      window.location.pathname + window.location.search
    );
  }, []);

  return (
    <>
      <motion.div
        ref={buttonRef}
        initial="hidden"
        whileInView="visible"
        exit="exit"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInAnimation({ y: 20, delay: 0.2 })}
      >
        <MainButton
          onClick={() => setIsWriteReviewModalShown(true)}
          className="h-[45px]"
        >
          Написати відгук
        </MainButton>
      </motion.div>
      <WriteReviewWithNotifications
        currentProduct={currentProduct}
        isWriteReviewModalShown={isWriteReviewModalShown}
        setIsWriteReviewModalShown={setIsWriteReviewModalShown}
      />
    </>
  );
}
