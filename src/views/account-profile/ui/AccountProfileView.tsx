import { ROUTES } from "@/shared/config/routes";
import { requireAccount } from "@/entities/account/api/requireAccount";
import { getAccountProfile } from "@/entities/account/api/getAccountProfile";
import { hasPassword } from "@/entities/account/api/hasPassword";
import AccountSettingsDelete from "@/features/account-settings/ui/AccountSettingsDelete";
import AccountSettingsDetailsForm from "@/features/account-settings/ui/AccountSettingsDetailsForm";
import AccountSettingsPasswordForm from "@/features/account-settings/ui/AccountSettingsPasswordForm";
import PickDelivery from "@/features/pick-delivery/ui/PickDelivery";
import AccountShell from "@/widgets/account-shell/ui/AccountShell";
import { setUpVerifiedAccount } from "@/features/auth/api/setUpVerifiedAccount";
import AuthSignOut from "@/features/auth/ui/AuthSignOut";

/**
 * /account/profile: the saved checkout details (with checkout's own
 * delivery fields), the password (disabled for an account without one)
 * and, at the very bottom, deleting the
 * account. Reads the session, so the route is dynamic.
 */
export default async function AccountProfileView() {
  const user = await requireAccount(ROUTES.accountProfile);
  await setUpVerifiedAccount(user);
  const [profile, canChangePassword] = await Promise.all([
    getAccountProfile(user),
    hasPassword(user.id),
  ]);

  return (
    <AccountShell signOut={<AuthSignOut />}>
      <h2 className="pb-4 lg:pb-6 mb-5 lg:mb-8 border-b border-gray text-[18px] lg:text-[24px] font-medium leading-[120%]">
        Мої дані
      </h2>
      <div className="flex flex-col gap-5">
        <AccountSettingsDetailsForm
          profile={profile}
          deliveryFields={<PickDelivery areFieldsRequired={false} />}
        />
        <AccountSettingsPasswordForm isDisabled={!canChangePassword} />
        <AccountSettingsDelete />
      </div>
    </AccountShell>
  );
}
