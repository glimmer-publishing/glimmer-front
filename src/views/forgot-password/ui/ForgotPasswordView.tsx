import { ROUTES } from "@/shared/config/routes";
import AuthCard from "@/features/auth/ui/AuthCard";
import AuthForgotPasswordForm from "@/features/auth/ui/AuthForgotPasswordForm";
import AuthTextLink from "@/features/auth/ui/AuthTextLink";

/**
 * /forgot-password: asks for the email the reset link goes to.
 */
export default function ForgotPasswordView() {
  return (
    <AuthCard
      title="Відновлення пароля"
      description="Вкажіть пошту, з якою реєструвалися. Ми надішлемо посилання для зміни пароля."
      footer={<ForgotPasswordFooter />}
    >
      <AuthForgotPasswordForm />
    </AuthCard>
  );
}

/* The line under the card: back to sign-in. */
function ForgotPasswordFooter() {
  return (
    <p>
      Згадали пароль? <AuthTextLink href={ROUTES.signIn}>Увійти</AuthTextLink>
    </p>
  );
}
