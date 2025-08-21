"use client";

import { useSession } from "next-auth/react";

/**
 * A hook to manage auth session state.
 * @returns { status, session, isLoading, isAuthenticated, isUnauthenticated }
 */
export function useAuthSession() {
  const { data: session, status } = useSession();

  return {
    session,
    status,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    isUnauthenticated: status === "unauthenticated",
  };
}
