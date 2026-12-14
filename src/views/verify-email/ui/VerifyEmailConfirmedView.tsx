import AuthCard from "@/features/auth/ui/AuthCard";
import AuthEmailConfirmed from "@/features/auth/ui/AuthEmailConfirmed";
import AuthResendForm from "@/features/auth/ui/AuthResendForm";

type VerifyEmailConfirmedViewProps = {
  /* Better Auth's error code when the link failed (TOKEN_EXPIRED, …). */
  error: string | null;
  /* Where a Google or Facebook sign-up was headed, unchecked. */
  next: string | null;
};

/**
 * /verify-email/confirmed: where the confirmation link lands, through
 * /api/account/verified. On success the customer is thanked and sent on to
 * the cabinet; a failed or expired link offers a new letter.
 */
export default function VerifyEmailConfirmedView({
  error,
  next,
}: VerifyEmailConfirmedViewProps) {
  if (error) {
    return (
      <AuthCard title="Посилання не спрацювало">
        <AuthResendForm
          intro={
            error === "TOKEN_EXPIRED"
              ? "Термін дії посилання минув. Вкажіть пошту, і ми надішлемо новий лист."
              : "Посилання недійсне або вже використане. Якщо пошту ще не підтверджено, вкажіть її, і ми надішлемо новий лист."
          }
        />
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Вітаємо в Glimmer!">
      <AuthEmailConfirmed next={next} />
    </AuthCard>
  );
}
