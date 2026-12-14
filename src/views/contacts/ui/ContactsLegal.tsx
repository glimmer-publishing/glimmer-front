import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/shared/lib/animation/animationVariants";
import { LEGAL_ENTITY } from "@/shared/config/constants";

/**
 * Who runs the shop: the legal entity, its code and address. Google's
 * OAuth brand review looks for the business behind the site here.
 */
export default function ContactsLegal() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeInAnimation({ y: 20 })}
      className="flex flex-col gap-1 mt-5 lg:mt-8 text-[12px] lg:text-[14px] leading-[140%] text-placeholder"
    >
      <p>
        {LEGAL_ENTITY.shortName}, код ЄДРПОУ {LEGAL_ENTITY.edrpou}
      </p>
      <p>Юридична адреса: {LEGAL_ENTITY.address}</p>
    </motion.div>
  );
}
