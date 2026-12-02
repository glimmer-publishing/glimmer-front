import AuthCard from "@/features/auth/ui/AuthCard";
import AuthVerifyEmail from "@/features/auth/ui/AuthVerifyEmail";

/**
 * /verify-email: what an account sees until its email is confirmed.
 */
export default function VerifyEmailView() {
  return (
    <AuthCard title="Підтвердіть пошту">
      <AuthVerifyEmail />
    </AuthCard>
  );
}
