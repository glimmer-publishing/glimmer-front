"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * Why /verify-email is shown: a letter was just sent (sign-up), or an
 * unconfirmed account tried to sign in and nothing was sent.
 */
export type PendingReason = "signUp" | "signIn";

/* The sign-up flow's state, kept for this browser tab. */
type AccountFlowState = {
  /* The unconfirmed account's email, for /verify-email. */
  pendingEmail: string | null;
  /* Why it is pending; decides what /verify-email says. */
  pendingReason: PendingReason | null;
  /* An email to start registration with (the order's, from /confirmation). */
  signUpEmail: string | null;
  /* True once read from sessionStorage. */
  hydrated: boolean;
  setPendingEmail: (email: string | null, reason?: PendingReason) => void;
  setSignUpEmail: (email: string | null) => void;
};

/**
 * Emails carried between the sign-up screens. Kept in sessionStorage, so a
 * reload of /verify-email still shows the address, and nothing outlives the
 * tab. Read on mount (rehydrateAccountStores), never during the first render.
 */
export const useAccountFlowStore = create<AccountFlowState>()(
  persist(
    (set) => ({
      pendingEmail: null,
      pendingReason: null,
      signUpEmail: null,
      hydrated: false,
      setPendingEmail: (email, reason) =>
        set({
          pendingEmail: email,
          pendingReason: email ? (reason ?? null) : null,
        }),
      setSignUpEmail: (email) => set({ signUpEmail: email }),
    }),
    {
      name: "glimmer-account-flow",
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
      partialize: ({ pendingEmail, pendingReason, signUpEmail }) => ({
        pendingEmail,
        pendingReason,
        signUpEmail,
      }),
      onRehydrateStorage: () => () =>
        useAccountFlowStore.setState({ hydrated: true }),
    }
  )
);

/* Whether this browser has signed in, as far as it remembers. */
type SignedInHintState = {
  /**
   * True after a sign-in here until a sign-out or a session check says
   * otherwise. Only a hint: it carries no identity and grants nothing.
   */
  signedIn: boolean;
  /* True once read from localStorage. */
  hydrated: boolean;
  setSignedIn: (signedIn: boolean) => void;
};

/**
 * The signed-in hint. It exists so a visitor who never signed in makes no
 * session request at all: only with the hint set does the browser ask
 * /api/auth whether the session is still valid.
 */
export const useSignedInHintStore = create<SignedInHintState>()(
  persist(
    (set) => ({
      signedIn: false,
      hydrated: false,
      setSignedIn: (signedIn) => set({ signedIn }),
    }),
    {
      name: "glimmer-signed-in",
      skipHydration: true,
      partialize: ({ signedIn }) => ({ signedIn }),
      onRehydrateStorage: () => () =>
        useSignedInHintStore.setState({ hydrated: true }),
    }
  )
);

/**
 * Saves the signed-in hint for the next page load only, leaving this page's
 * state alone: called just before leaving for Google or Facebook. Setting
 * it here would start a session check at once, find no session yet and
 * clear it again. The page the provider returns to reads it and checks the
 * session then, which also clears it after a failed or abandoned attempt.
 */
export const saveSignedInHintForNextPage = () => {
  const { name, storage } = useSignedInHintStore.persist.getOptions();
  try {
    void storage?.setItem(name as string, {
      state: { signedIn: true },
      version: 0,
    });
  } catch (error) {
    console.warn("Account storage unavailable:", error);
  }
};

/**
 * Reads both stores from storage. Idempotent; called on mount by the hooks
 * that use them. Storage that throws (private mode) leaves the defaults.
 */
export const rehydrateAccountStores = () => {
  try {
    if (!useSignedInHintStore.getState().hydrated) {
      void useSignedInHintStore.persist.rehydrate();
    }
    void useAccountFlowStore.persist.rehydrate();
  } catch (error) {
    console.warn("Account storage unavailable:", error);
    useSignedInHintStore.setState({ hydrated: true });
    useAccountFlowStore.setState({ hydrated: true });
  }
};
