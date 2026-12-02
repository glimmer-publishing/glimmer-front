import Link from "next/link";
import MainButton from "@/shared/ui/main-button/MainButton";

/**
 * What the orders page says before the first order.
 */
export default function AccountOrdersEmpty() {
  return (
    <div className="flex flex-col items-center gap-5 py-12 text-center">
      <p className="text-[14px] lg:text-[16px]">У вас ще немає замовлень.</p>
      <Link href="/catalog/all" className="w-[220px]">
        <MainButton className="h-[45px]">До каталогу</MainButton>
      </Link>
    </div>
  );
}
