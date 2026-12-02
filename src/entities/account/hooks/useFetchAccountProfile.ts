"use client";
import { useQuery } from "@tanstack/react-query";
import { loadAccountProfile } from "../api/loadAccountProfile";
import { ACCOUNT_QUERY_KEYS } from "../model/constants";
import { useAccountSession } from "./useAccountSession";

/**
 * The signed-in account's saved checkout details, for pre-filling checkout.
 * Asks nothing for a signed-out visitor. `isLoading` is true only while a
 * signed-in visitor's details are on their way, so a form can wait for them
 * without delaying anyone else; a failed read counts as "no details". Not
 * cached: read fresh each time a form opens, dropped when it closes.
 */
export const useFetchAccountProfile = () => {
  const { isSignedIn, user } = useAccountSession();
  const enabled = isSignedIn && !!user;

  const { data, isPending, isError } = useQuery({
    queryKey: [...ACCOUNT_QUERY_KEYS.profile, user?.id],
    queryFn: ({ signal }) => loadAccountProfile(signal),
    enabled,
    retry: false,
    gcTime: 0,
  });

  return {
    profile: enabled && !isError ? (data ?? null) : null,
    isLoading: isSignedIn && (!user || (isPending && !isError)),
  };
};
