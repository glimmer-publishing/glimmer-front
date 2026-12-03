import { ROUTES } from "@/shared/config/routes";
import { requireAccount } from "@/entities/account/api/requireAccount";
import { getCustomerOrders } from "@/entities/order/api/getCustomerOrders";
import { canReviewOrder } from "@/entities/order/lib/orders";
import WriteReviewLink from "@/features/write-review/ui/WriteReviewLink";
import AccountOrdersList from "@/widgets/account-orders/ui/AccountOrdersList";
import AccountShell from "@/widgets/account-shell/ui/AccountShell";
import { setUpVerifiedAccount } from "@/features/auth/api/setUpVerifiedAccount";
import AuthSignOut from "@/features/auth/ui/AuthSignOut";

/**
 * /account/orders: every order the account placed or that carries its
 * email, the history from KeyCRM included, newest first. A book in a received
 * order that is still on the site gets a review button. Reads the session,
 * so the route is dynamic.
 */
export default async function AccountOrdersView() {
  const user = await requireAccount(ROUTES.accountOrders);
  await setUpVerifiedAccount(user);
  const orders = await getCustomerOrders(user);

  return (
    <AccountShell signOut={<AuthSignOut />}>
      <AccountOrdersList
        orders={orders}
        lineAction={(order, line) =>
          canReviewOrder(order) &&
          !!line.product && (
            <WriteReviewLink
              categorySlug={line.product.categorySlug}
              slug={line.product.slug}
            />
          )
        }
      />
    </AccountShell>
  );
}
