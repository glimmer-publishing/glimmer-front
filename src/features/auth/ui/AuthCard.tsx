import { ReactNode } from "react";
import * as motion from "motion/react-client";
import Container from "@/shared/ui/container/Container";
import { fadeInAnimation } from "@/shared/lib/animation/animationVariants";

type AuthCardProps = {
  /* The screen's heading. */
  title: string;
  /* A line under the heading. */
  description?: ReactNode;
  /* The form or message. */
  children: ReactNode;
  /* Links under the card, such as "no account yet". */
  footer?: ReactNode;
};

/**
 * The centered card every sign-in screen is drawn in.
 */
export default function AuthCard({
  title,
  description,
  children,
  footer,
}: AuthCardProps) {
  return (
    <section className="pt-[85px]">
      <Container className="py-12 lg:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ y: 20 })}
          className="max-w-[440px] mx-auto"
        >
          <div className="px-5 py-8 lg:px-8 lg:py-10 rounded-[16px] border border-gray bg-white">
            <h1 className="mb-3 text-[20px] lg:text-[26px] leading-[120%] font-semibold uppercase text-main text-center">
              {title}
            </h1>
            {!!description && (
              <p className="mb-8 text-[12px] lg:text-[14px] leading-[140%] font-light text-center">
                {description}
              </p>
            )}
            {children}
          </div>
          {!!footer && (
            <div className="mt-6 text-[12px] lg:text-[14px] text-center">
              {footer}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
