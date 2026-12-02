import AuthCard from "@/features/auth/ui/AuthCard";
import AuthSignInForm from "@/features/auth/ui/AuthSignInForm";
import AuthSocialButtons from "@/features/auth/ui/AuthSocialButtons";
import SignInFooter from "./SignInFooter";

/**
 * /login: email and password (Google and Facebook while enabled).
 */
export default function SignInView() {
  return (
    <AuthCard
      title="Вхід"
      description="Увійдіть, щоб бачити свої замовлення та оформлювати нові швидше."
      footer={<SignInFooter />}
    >
      <AuthSocialButtons />
      <AuthSignInForm />
    </AuthCard>
  );
}
