"use client";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { loadSessionUser } from "../api/loadSessionUser";
import {
  ACCOUNT_QUERY_KEYS,
  ACCOUNT_SESSION_STALE_MS,
} from "../model/constants";
import { rehydrateAccountStores, useSignedInHintStore } from "../model/store";

/**
 * Whether the visitor is signed in, for the header, menus, review form and
 * checkout. Pages stay static: this runs in the browser only.
 *
 * Without the signed-in hint (a visitor who never signed in here) nothing is
 * requested and the answer is "signed out". With it, the answer is "signed
 * in" at once, and one session check per tab confirms it; if the session is
 * gone, the hint is cleared and the answer flips. `user` is set once the
 * check has answered.
 *
 * The check is keyed on the hint and dropped as soon as nothing reads it
 * (gcTime 0), so clearing the hint discards it and the next sign-in starts
 * with a fresh check: nothing is ever cleared by hand.
 */
export const useAccountSession = () => {
  const { signedIn: hint, hydrated } = useSignedInHintStore();
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);

  useEffect(rehydrateAccountStores, []);

  const enabled = hydrated && hint;
  const { data, isSuccess, isPending } = useQuery({
    queryKey: [...ACCOUNT_QUERY_KEYS.session, enabled],
    queryFn: loadSessionUser,
    enabled,
    staleTime: ACCOUNT_SESSION_STALE_MS,
    gcTime: 0,
  });

  useEffect(() => {
    if (enabled && isSuccess && !data) setSignedIn(false);
  }, [enabled, isSuccess, data, setSignedIn]);

  return {
    /* Signed in, or presumed so while the check runs. */
    isSignedIn: enabled && (!!data || isPending),
    /* The confirmed account, or null until the check answers. */
    user: enabled ? (data ?? null) : null,
  };
};
