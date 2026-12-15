import { ROUTES } from "@/shared/config/routes";
import AuthCard from "@/features/auth/ui/AuthCard";
import AuthSignUpForm from "@/features/auth/ui/AuthSignUpForm";
import AuthSocialButtons from "@/features/auth/ui/AuthSocialButtons";
import AuthTextLink from "@/features/auth/ui/AuthTextLink";

/**
 * /register: email and password, Google and Facebook.
 */
export default function SignUpView() {
  return (
    <AuthCard
      title="Реєстрація"
      description="Інформація про всі ваші замовлення буде в кабінеті."
      footer={<SignUpFooter />}
    >
      <AuthSocialButtons />
      <AuthSignUpForm />
    </AuthCard>
  );
}

/* The line under the card: a link to sign-in. */
function SignUpFooter() {
  return (
    <p>
      Вже є кабінет? <AuthTextLink href={ROUTES.signIn}>Увійти</AuthTextLink>
    </p>
  );
}
