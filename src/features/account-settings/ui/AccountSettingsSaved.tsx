"use client";

import { Dispatch, SetStateAction } from "react";
import Backdrop from "@/shared/ui/backdrop/Backdrop";
import NotificationPopUp from "@/shared/ui/notification-pop-up/NotificationPopUp";

type AccountSettingsSavedProps = {
  /* Whether it is shown. */
  isShown: boolean;
  /* Shows or hides it. */
  setIsShown: Dispatch<SetStateAction<boolean>>;
  /* What was saved. */
  description: string;
};

/**
 * The "saved" pop-up of the settings forms, with its backdrop.
 */
export default function AccountSettingsSaved({
  isShown,
  setIsShown,
  description,
}: AccountSettingsSavedProps) {
  return (
    <>
      <Backdrop isVisible={isShown} onClick={() => setIsShown(false)} />
      <NotificationPopUp
        headerTitle="Успіх"
        title="Збережено"
        description={description}
        isPopUpShown={isShown}
        setIsPopUpShown={setIsShown}
      />
    </>
  );
}
