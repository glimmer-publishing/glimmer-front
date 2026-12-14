import { ReactNode } from "react";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/shared/lib/animation/animationVariants";
import Container from "@/shared/ui/container/Container";

type LegalDocumentProps = {
  /* The document's name, the page's <h1>. */
  title: string;
  /* When this wording took effect, as shown, e.g. "14 грудня 2026 р.". */
  updatedAt: string;
  /* Its LegalSection blocks and any intro before them. */
  children: ReactNode;
};

/**
 * The frame of a legal page (privacy policy, terms, data deletion): the
 * title, the date of the current wording and the sections under it.
 */
export default function LegalDocument({
  title,
  updatedAt,
  children,
}: LegalDocumentProps) {
  return (
    <section>
      <Container>
        <div className="py-8 lg:py-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInAnimation({ y: 20 })}
            className="flex flex-col gap-2 mb-6 lg:mb-10"
          >
            <h1 className="text-[24px] lg:text-[32px] font-semibold leading-[120%]">
              {title}
            </h1>
            <p className="text-[13px] lg:text-[14px] leading-[140%] text-placeholder">
              Редакція від {updatedAt}
            </p>
          </motion.div>
          <div className="flex flex-col gap-6 lg:gap-8">{children}</div>
        </div>
      </Container>
    </section>
  );
}
