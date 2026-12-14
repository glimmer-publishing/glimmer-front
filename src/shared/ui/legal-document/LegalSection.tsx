import { ReactNode } from "react";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/shared/lib/animation/animationVariants";

type LegalSectionProps = {
  /* The numbered heading; none for an intro block. */
  title?: string;
  /* Its LegalText, LegalList and other blocks. */
  children: ReactNode;
};

/**
 * One section of a LegalDocument.
 */
export default function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: 0.1 }}
      variants={fadeInAnimation({ y: 20 })}
      className="flex flex-col gap-2"
    >
      {title && (
        <h2 className="text-[16px] lg:text-[18px] font-semibold leading-[140%]">
          {title}
        </h2>
      )}
      {children}
    </motion.div>
  );
}
