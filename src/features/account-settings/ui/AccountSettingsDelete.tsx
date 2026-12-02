"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignedInHintStore } from "@/entities/account/model/store";
import Backdrop from "@/shared/ui/backdrop/Backdrop";
import MainButton from "@/shared/ui/main-button/MainButton";
import Modal from "@/shared/ui/modal/Modal";
import { deleteAccount } from "../api/deleteAccount";

/**
 * The quiet "delete account" link at the bottom of the page and the modal
 * that confirms it. Deleting removes the account, its saved details and
 * our copy of its orders; KeyCRM keeps them, so the same email registering
 * again sees its history again.
 */
export default function AccountSettingsDelete() {
  const [isModalShown, setIsModalShown] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);

  const confirmDelete = async () => {
    setIsDeleting(true);
    setError(null);
    const result = await deleteAccount().catch(() => ({
      status: "error" as const,
    }));
    setIsDeleting(false);

    if (result.status === "error") {
      setError("Не вдалося видалити кабінет. Спробуйте ще раз.");
      return;
    }
    setSignedIn(false);
    router.push("/");
    router.refresh();
  };

  return (
    <div className="pt-2 text-right">
      <button
        type="button"
        onClick={() => setIsModalShown(true)}
        className="cursor-pointer text-[11px] lg:text-[12px] text-placeholder underline underline-offset-4 xl:hover:text-black focus-visible:text-black transition duration-300 ease-in-out"
      >
        Видалити кабінет
      </button>
      <Modal
        isPopUpShown={isModalShown}
        setIsPopUpShown={setIsModalShown}
        headerTitle="Видалити кабінет?"
      >
        <div className="flex flex-col gap-6 pt-6 text-left">
          <p className="text-[12px] lg:text-[15px] leading-[140%]">
            Кабінет, збережені дані та історію замовлень буде видалено. Це
            неможливо скасувати. Ваші замовлення залишаться в магазині, тож якщо
            ви зареєструєтесь знову з тією ж поштою, історія повернеться.
          </p>
          {!!error && (
            <p role="alert" className="text-[12px] text-accent">
              {error}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <MainButton
              className="h-[45px] sm:w-1/2"
              onClick={() => setIsModalShown(false)}
            >
              Залишити кабінет
            </MainButton>
            <MainButton
              variant="bordered"
              className="h-[45px] sm:w-1/2 border-accent text-accent"
              disabled={isDeleting}
              isLoading={isDeleting}
              loadingText="Видалення..."
              onClick={confirmDelete}
            >
              Видалити назавжди
            </MainButton>
          </div>
        </div>
      </Modal>
      <Backdrop
        isVisible={isModalShown}
        onClick={() => setIsModalShown(false)}
      />
    </div>
  );
}
