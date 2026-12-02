import { Suspense } from "react";
import AuthCard from "@/features/auth/ui/AuthCard";
import AuthResetPasswordForm from "@/features/auth/ui/AuthResetPasswordForm";

/**
 * /reset-password: the page the reset letter's link opens. The token is
 * read in the browser, so the page stays static.
 */
export default function ResetPasswordView() {
  return (
    <AuthCard
      title="Новий пароль"
      description="Придумайте новий пароль для кабінету."
    >
      <Suspense>
        <AuthResetPasswordForm />
      </Suspense>
    </AuthCard>
  );
}
