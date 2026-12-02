import AuthCard from "@/features/auth/ui/AuthCard";
import AuthFacebookEmailForm from "@/features/auth/ui/AuthFacebookEmailForm";
import SignInFooter from "./SignInFooter";

/**
 * /login/facebook: the email step of a Facebook sign-in. Orders are linked
 * by email, so it is always asked for and confirmed.
 */
export default function SignInFacebookEmailView() {
  return (
    <AuthCard
      title="Вкажіть пошту"
      description="Ми пов'язуємо замовлення з кабінетом за електронною поштою. Вкажіть її — ми надішлемо лист для підтвердження."
      footer={<SignInFooter />}
    >
      <AuthFacebookEmailForm />
    </AuthCard>
  );
}
