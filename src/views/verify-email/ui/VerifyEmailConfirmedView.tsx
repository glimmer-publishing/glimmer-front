import AuthCard from "@/features/auth/ui/AuthCard";
import AuthEmailConfirmed from "@/features/auth/ui/AuthEmailConfirmed";
import AuthTextLink from "@/features/auth/ui/AuthTextLink";
import { ROUTES } from "@/shared/config/routes";

type VerifyEmailConfirmedViewProps = {
  /* Better Auth's error code when the link failed (TOKEN_EXPIRED, …). */
  error: string | null;
  /* Where a Google or Facebook sign-up was headed, unchecked. */
  next: string | null;
};

/**
 * /verify-email/confirmed: where the confirmation link lands, through
 * /api/account/verified. On success the customer is thanked and sent on to
 * the cabinet; a failed or expired link only says so and points to signing
 * in or registering again.
 */
export default function VerifyEmailConfirmedView({
  error,
  next,
}: VerifyEmailConfirmedViewProps) {
  if (error) {
    return (
      <AuthCard title="Посилання не спрацювало">
        <div className="flex flex-col gap-4 text-center text-[12px] lg:text-[14px] leading-[140%]">
          <p>
            {error === "TOKEN_EXPIRED"
              ? "Термін дії посилання минув."
              : "Посилання недійсне або вже використане."}{" "}
            Якщо пошту вже підтверджено, просто увійдіть. Якщо ні —
            зареєструйтеся ще раз, і ми надішлемо новий лист.
          </p>
          <p>
            <AuthTextLink href={ROUTES.signIn}>Увійти</AuthTextLink>
            {" · "}
            <AuthTextLink href={ROUTES.signUp}>Зареєструватися</AuthTextLink>
          </p>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Вітаємо в Glimmer!">
      <AuthEmailConfirmed next={next} />
    </AuthCard>
  );
}
