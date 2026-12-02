"use client";
import { ROUTES } from "@/shared/config/routes";
import { requestGoogleSignIn } from "./http/requestGoogleSignIn";

/* Starts Google sign-in, landing on the orders afterwards. */
export const signInWithGoogle = () => requestGoogleSignIn(ROUTES.accountOrders);
