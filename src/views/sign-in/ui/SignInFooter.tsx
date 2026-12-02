import { ROUTES } from "@/shared/config/routes";
import AuthTextLink from "@/features/auth/ui/AuthTextLink";

/**
 * The line under the sign-in card: a link to registration.
 */
export default function SignInFooter() {
  return (
    <p>
      Ще немає кабінету?{" "}
      <AuthTextLink href={ROUTES.signUp}>Зареєструватися</AuthTextLink>
    </p>
  );
}
